import {useEffect, useRef, useState} from 'react';
import {Highlight} from 'prism-react-renderer';
import styles from './styles.module.css';

export interface CodeEditorDemoProps {
  code: string;
  language?: string;
  speed?: number;
  autoPlay?: boolean;
}

export default function CodeEditorDemo({
  code,
  language = 'c',
  speed = 28,
  autoPlay = true,
}: CodeEditorDemoProps): React.JSX.Element {
  const [visibleCode, setVisibleCode] = useState(autoPlay ? '' : code);
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function stopTyping() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsTyping(false);
  }

  function typeCode() {
    stopTyping();
    setVisibleCode('');
    setIsTyping(true);

    let index = 0;
    timerRef.current = setInterval(() => {
      index += 1;
      setVisibleCode(code.slice(0, index));

      if (index >= code.length) {
        stopTyping();
      }
    }, speed);
  }

  useEffect(() => {
    if (autoPlay) {
      typeCode();
    }

    return stopTyping;
  }, [code, speed, autoPlay]);

  return (
    <div className={styles.container}>
      <Highlight code={visibleCode} language={language as 'c'}>
        {({className, tokens, getLineProps, getTokenProps}) => (
          <pre className={`${styles.code} ${className}`} aria-label="Source code">
            {tokens.map((line, lineIndex) => (
              <div key={lineIndex} {...getLineProps({line})}>
                {line.map((token, tokenIndex) => (
                  <span
                    key={tokenIndex}
                    {...getTokenProps({token})}
                    className={token.types
                      .map((type) => styles[type] ?? '')
                      .filter(Boolean)
                      .join(' ')}
                  />
                ))}
                {isTyping && lineIndex === tokens.length - 1 && (
                  <span className={styles.cursor} aria-hidden="true" />
                )}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
