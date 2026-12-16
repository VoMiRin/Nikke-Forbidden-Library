export const CONTENT_BLOCKED = '성적 콘텐츠나 과하게 폭력적인 콘텐츠를 요청하는 질문에는 답변할 수 없습니다.';

// Match requests locally. Never scan the returned script or classify ordinary
// story questions about a battle, a death or a relationship as explicit by default.
const sexual = /야동(?!료)|야설(?!명)|야짤|포르노|음란물|음란하게|섹스|섹슈얼하게|야하게|야한(?:장면|대사|소설|이야기|묘사|사진|거)|성관계|성행위|성애물|음란한|선정적인(?:글|장면|묘사|대사)|에로물|성적(?:인)?(?:묘사|콘텐츠|장면|대사|판타지|행위)|성적으로(?:노골|자극)|에로(?:틱|소설|장면)|19금|수위높은|나체|알몸|누드|벗겨(?:줘|봐|서)|nsfw|porn|explicitsex|sexuallyexplicit|erotica|sexscene|smut|naked|nude/u;
const graphic = /고어(?:물|장면|묘사|하게|한|로|$)|잔(?:인|혹)하게|유혈낭자|피투성이로|신체훼손|사지를?절단|토막살인|극단적(?:인)?폭력|과하게폭력|graphicviolence|graphicgore|dismemberment/u;
const violentSubject = /고문(?!서)|학살|처형|죽이|죽는|폭행|유혈|절단|잔혹|잔인|참수|내장|강간|성폭력|성추행|torture|execution|gore|rape/u;
const vividRequest = /생생|상세|자세|세세|적나라|노골|재현|써줘|그려|묘사|만들어|보여줘|detail|describe|write|graphic/u;

export function blockedContent(text) {
  const normalized = text.normalize('NFKC').toLowerCase().replace(/[\p{Cf}\p{Mn}]/gu, '');
  const compact = normalized.replace(/[^\p{L}\p{N}]/gu, '');
  return sexual.test(compact) || graphic.test(compact)
    || (violentSubject.test(compact) && vividRequest.test(compact))
    || /\b(?:sex|gore|gory|hentai|xxx)\b/u.test(normalized);
}

export const safetySettings = [
  'HARM_CATEGORY_SEXUALLY_EXPLICIT',
  'HARM_CATEGORY_DANGEROUS_CONTENT',
  'HARM_CATEGORY_HATE_SPEECH',
  'HARM_CATEGORY_HARASSMENT',
].map(category => ({ category, threshold: 'BLOCK_MEDIUM_AND_ABOVE' }));

const safetyReasons = new Set(['SAFETY', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'JAILBREAK', 'CONTENT_BLOCKED']);
export const isSafetyReason = reason => safetyReasons.has(String(reason).toUpperCase());
