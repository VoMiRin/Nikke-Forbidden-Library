import React, { useEffect, useRef, useState } from 'react';
import { AiAskPanel } from './AiAskPanel';

const MCP_URL = 'https://nikkeforbiddenlibrary.com/api/mcp';

const MCP_CONFIG = `{
  "mcpServers": {
    "nikke-library": {
      "serverUrl": "${MCP_URL}"
    }
  }
}`;
const MCP_COMMAND = `agy mcp add nikke-library ${MCP_URL}`;

const NOTE = 'text-[13px] text-nikke-text-muted';

const CopyBox: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const code = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      if (code.current) {
        const range = document.createRange();
        range.selectNodeContents(code.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        setCopied(document.execCommand('copy'));
      }
    }
  };

  return (
    <div className="flex items-center gap-2 rounded-lg border border-nikke-border bg-nikke-surface py-1 pl-3 pr-1">
      <code ref={code} className="min-w-0 flex-1 select-all whitespace-pre-wrap break-all py-1 font-mono text-[13px] text-nikke-text-primary">{text}</code>
      <button type="button" onClick={copy} aria-label={`${label} 복사`} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-md px-3 font-medium text-nikke-highlight hover:bg-nikke-surface-high">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4">
          {copied ? <path d="M3 10l5 5 9-10" /> : <><rect x="7" y="7" width="10" height="11" rx="2" /><path d="M13 5V4a2 2 0 00-2-2H5a2 2 0 00-2 2v7a2 2 0 002 2" /></>}
        </svg>
        <span aria-live="polite">{copied ? '복사됨' : '복사'}</span>
      </button>
    </div>
  );
};

const GuideLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-nikke-highlight underline underline-offset-4 hover:text-nikke-accent-strong">{children}</a>
);

const Steps: React.FC<{ start?: number; children: React.ReactNode }> = ({ start, children }) => (
  <ol start={start} className="list-decimal space-y-1 pl-5 marker:text-nikke-highlight">{children}</ol>
);

const AiSection: React.FC<{ name: string; children: React.ReactNode }> = ({ name, children }) => (
  <details className="group/ai border-t border-nikke-border last:border-b">
    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 font-medium text-nikke-text-primary hover:text-nikke-highlight [&::-webkit-details-marker]:hidden">
      {name}
      <span aria-hidden="true" className="px-1 text-xl text-nikke-text-muted transition-transform group-open/ai:rotate-90">›</span>
    </summary>
    <div className="space-y-2 pb-4">{children}</div>
  </details>
);

const ConnectionGuide: React.FC<{ guideRef: React.RefObject<HTMLDetailsElement | null> }> = ({ guideRef }) => (
  <details ref={guideRef} className="group mt-3 border-b border-nikke-border text-sm leading-[1.75] text-nikke-text-secondary">
    <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-medium text-nikke-highlight hover:text-nikke-accent-strong [&::-webkit-details-marker]:hidden">
      <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-90">›</span>
      Claude·ChatGPT·Gemini에 연결해서 물어보기
    </summary>
    <div className="space-y-4 pb-5 [word-break:keep-all]">
      <p>
        평소 쓰는 AI에 아래 주소를 한 번 등록해 두면, 그 AI가 니케 금서고의 대본과 기록을 직접 찾아 읽고 답합니다.
        이 페이지의 하루 질문 수는 줄지 않고, 대신 연결한 AI의 사용량을 씁니다.
      </p>
      <div>
        <p className="mb-1.5 font-medium text-nikke-text-primary">등록할 주소</p>
        <CopyBox text={MCP_URL} label="주소" />
      </div>
      <div>
        <p className="mb-1.5 font-medium text-nikke-text-primary">쓰는 AI를 누르면 등록 방법이 나옵니다</p>
        <AiSection name="Claude">
          <Steps>
            <li><GuideLink href="https://claude.ai/customize/connectors">Claude의 커넥터 화면</GuideLink>을 열고 추가(Add) → 커스텀 커넥터 추가(Add custom connector)를 누릅니다.</li>
            <li>위 주소를 붙여 넣고 계속(Continue) → 추가(Add)를 누릅니다. 이름을 묻는 칸에는 '니케 금서고'라고 적습니다.</li>
            <li>새 대화의 입력창에서 + 단추를 누르고, 커넥터에서 '니케 금서고'를 켠 뒤 질문합니다.</li>
          </Steps>
          <p className={NOTE}>무료 요금제에서도 커스텀 커넥터를 하나까지 등록할 수 있습니다.</p>
        </AiSection>
        <AiSection name="ChatGPT">
          <Steps>
            <li>웹 브라우저로 <GuideLink href="https://chatgpt.com/plugins">ChatGPT의 플러그인 화면</GuideLink>을 열고 + 단추 → 커스텀 MCP 서버 추가(Add custom MCP server)를 누릅니다.</li>
            <li>이름에는 '니케 금서고', 서버 주소(Server URL)에는 위 주소를 넣고, 인증은 '인증 없음(No authentication)'을 고릅니다.</li>
            <li>주의 사항을 읽고 동의한 뒤 플러그인으로 만들기(Create as a plugin)를 누르고, 만들어진 플러그인을 설치합니다.</li>
            <li>새 대화의 입력창에 @를 치고 '니케 금서고'를 고른 뒤 질문합니다.</li>
          </Steps>
          <p className={NOTE}>요금제나 계정에 따라 이 메뉴가 보이지 않을 수 있습니다.</p>
        </AiSection>
        <AiSection name="Gemini (Antigravity)">
          <p>
            Gemini 앱의 연결 기능은 아직 미국에서만 열려 있습니다. 한국에서는 구글의 PC용 프로그램{' '}
            <GuideLink href="https://antigravity.google/">Antigravity</GuideLink>에 등록해서 Gemini로 물어볼 수 있습니다.
          </p>
          <Steps>
            <li>왼쪽 메뉴의 Customizations → Installed를 열고, MCP Servers 제목 옆의 Copy Config File Path를 눌러 설정 파일의 위치를 복사합니다.</li>
            <li>메모장 같은 편집기로 그 파일을 열어 아래 내용을 넣고 저장합니다. 이미 등록한 서버가 있다면 mcpServers 안에 nikke-library 부분만 더합니다.</li>
          </Steps>
          <CopyBox text={MCP_CONFIG} label="설정" />
          <Steps start={3}>
            <li>MCP Servers 목록에 nikke-library가 보이면 새 대화에서 질문합니다. 보이지 않으면 프로그램을 다시 켭니다.</li>
          </Steps>
          <p className={NOTE}>터미널용 Antigravity CLI를 쓴다면 아래 한 줄이면 됩니다.</p>
          <CopyBox text={MCP_COMMAND} label="명령" />
        </AiSection>
      </div>
      <p>
        질문할 때 어디서 찾을지 함께 적으면 더 잘 찾습니다.
        <span className="mt-1 block text-nikke-text-primary">예) 니케 금서고에서 찾아서, 라피의 과거를 대사와 함께 정리해 줘.</span>
      </p>
      <ul className="list-disc space-y-1 pl-5 text-[13px] text-nikke-text-muted">
        <li>등록할 때 확인되지 않은 서버라는 안내가 나올 수 있습니다. 이 연결은 대본과 기록을 읽기만 하며, 로그인을 요구하거나 질문 내용을 저장하지 않습니다.</li>
        <li>다른 AI를 쓴다면 설정에서 'MCP 서버'나 '커스텀 커넥터' 추가 메뉴를 찾아 같은 주소를 넣으면 됩니다.</li>
        <li>메뉴 이름은 AI가 업데이트되면서 조금 달라질 수 있습니다.</li>
      </ul>
    </div>
  </details>
);

interface AiChatPageProps {
  onNavigateToSearch?: () => void;
}

export const AiChatPage: React.FC<AiChatPageProps> = ({ onNavigateToSearch }) => {
  const guideRef = useRef<HTMLDetailsElement>(null);
  const openGuide = () => {
    if (guideRef.current) guideRef.current.open = true;
  };

  return (
    <div className="max-w-[820px]">
      <h1 className="font-headline text-[clamp(36px,4.4vw,52px)] font-bold leading-[1.1] tracking-[-0.01em] text-nikke-text-primary">
        기록 질의
      </h1>
      <p className="mt-3 text-[15px] text-nikke-text-secondary">
        스토리 아카이브를 근거로 답하고, 참고한 기록을 함께 표시합니다.
      </p>
      {/* AI 호출은 느리고 한도가 있으므로, 단순 찾기는 즉시 결과가 나오는 검색으로 안내한다 */}
      {onNavigateToSearch && (
        <p className="mt-2 text-sm leading-[1.7] text-nikke-text-muted">
          특정 대사나 화자를 찾을 때는{' '}
          <button
            type="button"
            onClick={onNavigateToSearch}
            className="font-medium text-nikke-highlight underline underline-offset-4 hover:text-nikke-accent-strong"
          >
            기록 검색
          </button>
          이 기다림 없이 바로 결과를 보여 줍니다. AI 질의는 줄거리 요약이나 인물·세계관 맥락을 물을 때 활용해 주세요.
        </p>
      )}
      <AiAskPanel onLimit={openGuide}>
        <ConnectionGuide guideRef={guideRef} />
      </AiAskPanel>
    </div>
  );
};
