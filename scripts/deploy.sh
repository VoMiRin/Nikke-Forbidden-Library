#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

load_env_file() {
  local file_path="$1"
  if [[ ! -f "$file_path" ]]; then
    return
  fi

  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line#"${line%%[![:space:]]*}"}"
    line="${line%"${line##*[![:space:]]}"}"
    if [[ -z "$line" || "$line" == \#* || "$line" != *=* ]]; then
      continue
    fi

    local key="${line%%=*}"
    local value="${line#*=}"
    key="${key%"${key##*[![:space:]]}"}"
    value="${value#"${value%%[![:space:]]*}"}"
    value="${value%"${value##*[![:space:]]}"}"
    value="${value%\"}"
    value="${value#\"}"
    value="${value%\'}"
    value="${value#\'}"

    if [[ "$key" =~ ^[A-Za-z_][A-Za-z0-9_]*$ && -z "${!key:-}" ]]; then
      export "$key=$value"
    fi
  done < "$file_path"
}

load_env_file ".env.local"
load_env_file ".env"

PROJECT_ID="${PROJECT_ID:-$(gcloud config get-value project 2>/dev/null || true)}"
REGION="${REGION:-asia-northeast3}"
ARTIFACT_REPOSITORY="${ARTIFACT_REPOSITORY:-nikke-containers}"
IMAGE_NAME="${IMAGE_NAME:-nikke-search-api}"
SERVICE_NAME="${SERVICE_NAME:-nikke-search-api}"
DEPLOY_HOSTING="${DEPLOY_HOSTING:-1}"
RUN_MAX_INSTANCES="${RUN_MAX_INSTANCES:-1}"
GEMINI_SECRET_NAME="${GEMINI_SECRET_NAME:-nikke-gemini-api-key}"
SYNC_GEMINI_SECRET="${SYNC_GEMINI_SECRET:-1}"
RUN_SERVICE_ACCOUNT_NAME="${RUN_SERVICE_ACCOUNT_NAME:-nikke-search-api-runtime}"
MCP_ENABLED="${MCP_ENABLED:-1}"
RATE_LIMIT_WINDOW_MS="${RATE_LIMIT_WINDOW_MS:-60000}"
RATE_LIMIT_MAX_REQUESTS="${RATE_LIMIT_MAX_REQUESTS:-120}"
ASK_GLOBAL_RATE_LIMIT_WINDOW_MS="${ASK_GLOBAL_RATE_LIMIT_WINDOW_MS:-60000}"
ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS="${ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS:-6}"
ASK_DAILY_QUESTIONS="${ASK_DAILY_QUESTIONS-20}"
ASK_MONTHLY_BUDGET_USD="${ASK_MONTHLY_BUDGET_USD-45}"
ASK_PERSON_DAILY_QUESTIONS="${ASK_PERSON_DAILY_QUESTIONS-5}"
GEMINI_RETRY_COUNT="${GEMINI_RETRY_COUNT:-3}"
GEMINI_RETRY_INITIAL_DELAY_MS="${GEMINI_RETRY_INITIAL_DELAY_MS:-5000}"
GEMINI_RETRY_MAX_DELAY_MS="${GEMINI_RETRY_MAX_DELAY_MS:-60000}"
GEMINI_PROVIDER_COOLDOWN_MS="${GEMINI_PROVIDER_COOLDOWN_MS:-60000}"
ASK_LOG_STORAGE="${ASK_LOG_STORAGE:-firestore}"
ASK_LOG_PROJECT_ID="${ASK_LOG_PROJECT_ID:-$PROJECT_ID}"
ASK_LOG_DATABASE_ID="${ASK_LOG_DATABASE_ID:-(default)}"
ASK_LOG_COLLECTION="${ASK_LOG_COLLECTION:-aiAskLogs}"
ASK_LOG_DEFAULT_STATUS="${ASK_LOG_DEFAULT_STATUS:-pending_review}"
ASK_LOG_INCLUDE_PROMPT="${ASK_LOG_INCLUDE_PROMPT:-1}"
ASK_LOG_INCLUDE_ANSWER="${ASK_LOG_INCLUDE_ANSWER:-1}"
ASK_LOG_WRITE_TIMEOUT_MS="${ASK_LOG_WRITE_TIMEOUT_MS:-3000}"
EFFECTIVE_GEMINI_API_KEY=""

is_usable_gemini_api_key() {
  local candidate="${1:-}"
  [[ -n "$candidate" && "$candidate" != "PLACEHOLDER_API_KEY" && "$candidate" != *YOUR_* ]]
}

select_gemini_api_key() {
  if is_usable_gemini_api_key "${GEMINI_API_KEY:-}"; then
    EFFECTIVE_GEMINI_API_KEY="$GEMINI_API_KEY"
    return
  fi

  if is_usable_gemini_api_key "${GOOGLE_API_KEY:-}"; then
    EFFECTIVE_GEMINI_API_KEY="$GOOGLE_API_KEY"
    return
  fi

  local candidate
  local key_list="${GEMINI_API_KEYS:-}"
  key_list="${key_list//,/ }"
  for candidate in $key_list; do
    if is_usable_gemini_api_key "$candidate"; then
      EFFECTIVE_GEMINI_API_KEY="$candidate"
      return
    fi
  done

  local index
  for index in {1..10}; do
    local key_name="GEMINI_API_KEY_${index}"
    candidate="${!key_name:-}"
    if is_usable_gemini_api_key "$candidate"; then
      EFFECTIVE_GEMINI_API_KEY="$candidate"
      return
    fi
  done
}

select_gemini_api_key

if [[ -z "$PROJECT_ID" ]]; then
  echo "PROJECT_ID is empty. Run 'gcloud config set project <project-id>' or set PROJECT_ID explicitly."
  exit 1
fi

IMAGE_URI="${REGION}-docker.pkg.dev/${PROJECT_ID}/${ARTIFACT_REPOSITORY}/${IMAGE_NAME}"

require_command() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Required command not found: $1"
    exit 1
  fi
}

require_command npm
require_command gcloud
require_command firebase

if [[ "$SYNC_GEMINI_SECRET" == "1" && -z "$EFFECTIVE_GEMINI_API_KEY" ]]; then
  echo "Gemini API key is empty. Set GEMINI_API_KEY, GOOGLE_API_KEY, GEMINI_API_KEYS, or GEMINI_API_KEY_1 in .env.local."
  exit 1
fi

echo "==> Deploy configuration"
echo "PROJECT_ID=$PROJECT_ID"
echo "REGION=$REGION"
echo "ARTIFACT_REPOSITORY=$ARTIFACT_REPOSITORY"
echo "IMAGE_NAME=$IMAGE_NAME"
echo "SERVICE_NAME=$SERVICE_NAME"
echo "DEPLOY_HOSTING=$DEPLOY_HOSTING"
echo "RUN_MAX_INSTANCES=$RUN_MAX_INSTANCES"
echo "GEMINI_SECRET_NAME=$GEMINI_SECRET_NAME"
echo "SYNC_GEMINI_SECRET=$SYNC_GEMINI_SECRET"
echo "ASK_LOG_STORAGE=$ASK_LOG_STORAGE"
echo "ASK_LOG_PROJECT_ID=$ASK_LOG_PROJECT_ID"
echo "ASK_LOG_COLLECTION=$ASK_LOG_COLLECTION"
echo

echo "==> Building frontend and search assets"
npm run build

if [[ ! -f "public/search-index.json" ]]; then
  echo "Missing public/search-index.json after build."
  exit 1
fi

node scripts/checkDeployGraph.mjs

echo "==> Building and pushing search API image"
gcloud builds submit \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --config cloudbuild.search-api.yaml \
  --substitutions="_IMAGE=${IMAGE_URI}" \
  .

if [[ "$SYNC_GEMINI_SECRET" == "1" ]]; then
  echo "==> Syncing Gemini API key to Secret Manager"
  if ! gcloud secrets describe "$GEMINI_SECRET_NAME" --project="$PROJECT_ID" >/dev/null 2>&1; then
    gcloud secrets create "$GEMINI_SECRET_NAME" \
      --project="$PROJECT_ID" \
      --replication-policy="automatic"
  fi

  printf '%s' "$EFFECTIVE_GEMINI_API_KEY" | gcloud secrets versions add "$GEMINI_SECRET_NAME" \
    --project="$PROJECT_ID" \
    --data-file=-
fi

RUN_SERVICE_ACCOUNT="${RUN_SERVICE_ACCOUNT_NAME}@${PROJECT_ID}.iam.gserviceaccount.com"

# Adding a binding does not remove broader grants on a pre-existing account.
# Check direct bindings only. Never revoke roles from an existing principal.
check_runtime_roles() {
  local allowed="$1"
  shift
  local roles role
  roles="$(gcloud "$@" --flatten='bindings[].members' \
    --filter="bindings.members=serviceAccount:${RUN_SERVICE_ACCOUNT}" \
    --format='value(bindings.role)')"
  while IFS= read -r role; do
    if [[ -n "$role" && "$role" != "$allowed" ]]; then
      echo "Unexpected runtime service account role: $role" >&2
      exit 1
    fi
  done <<< "$roles"
}

if ! gcloud iam service-accounts describe "$RUN_SERVICE_ACCOUNT" --project="$PROJECT_ID" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$RUN_SERVICE_ACCOUNT_NAME" --project="$PROJECT_ID"
fi
check_runtime_roles roles/datastore.user projects get-iam-policy "$ASK_LOG_PROJECT_ID"
if [[ "$PROJECT_ID" != "$ASK_LOG_PROJECT_ID" ]]; then
  check_runtime_roles "" projects get-iam-policy "$PROJECT_ID"
fi
check_runtime_roles roles/secretmanager.secretAccessor secrets get-iam-policy "$GEMINI_SECRET_NAME" --project="$PROJECT_ID"
gcloud projects add-iam-policy-binding "$ASK_LOG_PROJECT_ID" \
  --member="serviceAccount:${RUN_SERVICE_ACCOUNT}" \
  --role="roles/datastore.user" >/dev/null
gcloud secrets add-iam-policy-binding "$GEMINI_SECRET_NAME" \
  --project="$PROJECT_ID" \
  --member="serviceAccount:${RUN_SERVICE_ACCOUNT}" \
  --role="roles/secretmanager.secretAccessor" >/dev/null

echo "==> Deploying Cloud Run service"
gcloud run deploy "$SERVICE_NAME" \
  --image "$IMAGE_URI" \
  --region "$REGION" \
  --allow-unauthenticated \
  --cpu 1 \
  --project "$PROJECT_ID" \
  --service-account "$RUN_SERVICE_ACCOUNT" \
  --memory 1Gi \
  --timeout 600 \
  --min-instances 0 \
  --max-instances "$RUN_MAX_INSTANCES" \
  --set-env-vars="MCP_ENABLED=${MCP_ENABLED},RATE_LIMIT_WINDOW_MS=${RATE_LIMIT_WINDOW_MS},RATE_LIMIT_MAX_REQUESTS=${RATE_LIMIT_MAX_REQUESTS},ASK_GLOBAL_RATE_LIMIT_WINDOW_MS=${ASK_GLOBAL_RATE_LIMIT_WINDOW_MS},ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS=${ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS},ASK_DAILY_QUESTIONS=${ASK_DAILY_QUESTIONS},ASK_MONTHLY_BUDGET_USD=${ASK_MONTHLY_BUDGET_USD},ASK_PERSON_DAILY_QUESTIONS=${ASK_PERSON_DAILY_QUESTIONS},GEMINI_RETRY_COUNT=${GEMINI_RETRY_COUNT},GEMINI_RETRY_INITIAL_DELAY_MS=${GEMINI_RETRY_INITIAL_DELAY_MS},GEMINI_RETRY_MAX_DELAY_MS=${GEMINI_RETRY_MAX_DELAY_MS},GEMINI_PROVIDER_COOLDOWN_MS=${GEMINI_PROVIDER_COOLDOWN_MS},ASK_LOG_STORAGE=${ASK_LOG_STORAGE},ASK_LOG_PROJECT_ID=${ASK_LOG_PROJECT_ID},ASK_LOG_DATABASE_ID=${ASK_LOG_DATABASE_ID},ASK_LOG_COLLECTION=${ASK_LOG_COLLECTION},ASK_LOG_DEFAULT_STATUS=${ASK_LOG_DEFAULT_STATUS},ASK_LOG_INCLUDE_PROMPT=${ASK_LOG_INCLUDE_PROMPT},ASK_LOG_INCLUDE_ANSWER=${ASK_LOG_INCLUDE_ANSWER},ASK_LOG_WRITE_TIMEOUT_MS=${ASK_LOG_WRITE_TIMEOUT_MS}" \
  --set-secrets="GEMINI_API_KEY=${GEMINI_SECRET_NAME}:latest"

if [[ "$DEPLOY_HOSTING" == "1" ]]; then
  echo "==> Deploying Firebase Hosting"
  firebase deploy --only hosting:main
else
  echo "==> Skipping Firebase Hosting deploy because DEPLOY_HOSTING=$DEPLOY_HOSTING"
fi

echo
echo "Deployment completed."
