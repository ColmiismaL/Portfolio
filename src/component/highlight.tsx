import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import hljs from 'highlight.js/lib/core';
import lasso from 'highlight.js/lib/languages/lasso';
import perl from 'highlight.js/lib/languages/perl';
import abnf from 'highlight.js/lib/languages/abnf';
import 'highlight.js/styles/vs2015.css';

// 2023년 배포본의 자동 감지 결과를 고정해 기존 예제 색상을 유지한다.
hljs.registerLanguage('lasso', lasso);
hljs.registerLanguage('perl', perl);
hljs.registerLanguage('abnf', abnf);

const Component = styled.div`
  background-color: #2e2e2e;
  border-radius: 6px;
  margin: 16px 0;

  code.hljs {
    background: none;
    color: #f8f8f2;
    text-shadow: 0 1px rgba(0, 0, 0, 0.3);
    font-family: Consolas, Monaco, 'Andale Mono', 'Ubuntu Mono', monospace;
    font-size: 1em;
    line-height: 1.5;
    white-space: pre;
    tab-size: 4;
  }

  /* ESLint 설정 문자열 안의 @typescript는 변수로 강조하지 않는다. */
  .hljs-string .hljs-variable {
    color: inherit;
  }
`;

interface CodeProps {
  codeInput: string;
  language: 'lasso' | 'perl' | 'abnf' | 'plaintext';
}

export default function Code({ codeInput, language }: CodeProps) {
  const code = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = code.current;
    if (!element || language === 'plaintext') return;
    element.textContent = codeInput;
    delete element.dataset.highlighted;
    hljs.highlightElement(element);
  }, [codeInput, language]);

  return (
    <Component>
      <pre>
        {language === 'plaintext' ? (
          <code className="hljs">{codeInput}</code>
        ) : (
          <code className={`language-${language}`} ref={code} />
        )}
      </pre>
    </Component>
  );
}
