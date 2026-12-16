import React, { useEffect, useRef, useState } from 'react';
import { AiAskPanel } from './AiAskPanel';

const MCP_URL = 'https://nikkeforbiddenlibrary.com/api/mcp';

const ConnectionGuide: React.FC<{ guideRef: React.RefObject<HTMLDetailsElement | null> }> = ({ guideRef }) => {
  const address = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(MCP_URL);
      setCopied(true);
    } catch {
      if (address.current) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        setCopied(document.execCommand('copy'));
      }
    }
  };

  return (
    <details ref={guideRef} className="group mt-3 border-b border-nikke-border text-sm leading-[1.75] text-nikke-text-secondary">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-medium text-nikke-highlight hover:text-nikke-accent-strong [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-90">›</span>
        내 AI에 연결하기
      </summary>
      <div className="space-y-3 pb-5 [word-break:keep-all]">
        <p>평소 쓰는 AI에 이 아카이브를 연결하면, 여기의 하루 질문 수와 상관없이 물어볼 수 있습니다. 답변은 연결한 AI가 만듭니다.</p>
        <div className="flex items-center gap-2 rounded-lg border border-nikke-border bg-nikke-surface py-1 pl-3 pr-1">
          <code ref={address} className="min-w-0 flex-1 select-all break-all font-mono text-[13px] text-nikke-text-primary">{MCP_URL}</code>
          <button type="button" onClick={copy} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-3 font-medium text-nikke-highlight hover:bg-nikke-surface-high">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-4 w-4">
              {copied ? <path d="M3 10l5 5 9-10" /> : <><rect x="7" y="7" width="10" height="11" rx="2" /><path d="M13 5V4a2 2 0 00-2-2H5a2 2 0 00-2 2v7a2 2 0 002 2" /></>}
            </svg>
            복사
          </button>
        </div>
        <p>이름은 '니케 금서고'로 적으면 됩니다.</p>
        <ol className="list-decimal space-y-1 pl-5 marker:text-nikke-highlight">
          <li>AI의 설정에서 커넥터나 연결된 앱 메뉴를 엽니다.</li>
          <li>직접 추가(커스텀 커넥터, MCP)를 고르고 위 주소를 붙여 넣습니다. 로그인은 필요 없습니다.</li>
          <li>새 대화에서 연결한 아카이브를 켜고 질문합니다.</li>
        </ol>
        <p className="text-[13px] text-nikke-text-muted">메뉴 이름과 쓸 수 있는 요금제는 AI마다 다릅니다. 이 연결은 대본과 기록을 읽기만 합니다.</p>
      </div>
    </details>
  );
};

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
