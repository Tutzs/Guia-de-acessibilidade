import React, {useState, type ReactNode} from 'react';

const PASSO = 2;
const LIMITE = 5;

/** Demonstração de botões que aumentam e diminuem a fonte do texto. */
export default function AjusteFonte({children}: {children: ReactNode}): ReactNode {
  const [nivel, setNivel] = useState(0);

  return (
    <>
      <div style={{fontSize: `calc(1em + ${nivel * PASSO}px)`}}>{children}</div>
      <div className="margin-top--md">
        <button
          type="button"
          className="button button--secondary button--lg margin-right--sm"
          aria-label="Aumentar fonte"
          onClick={() => setNivel((n) => Math.min(n + 1, LIMITE))}>
          A+
        </button>
        <button
          type="button"
          className="button button--secondary button--lg"
          aria-label="Diminuir fonte"
          onClick={() => setNivel((n) => Math.max(n - 1, -LIMITE))}>
          A-
        </button>
      </div>
    </>
  );
}
