import React, {useState, type ReactNode} from 'react';
import styles from './styles.module.css';

const PASSO = 2;
const LIMITE = 5;

/** Demonstração de botões que aumentam e diminuem a fonte do texto. */
export default function AjusteFonte({children}: {children: ReactNode}): ReactNode {
  const [nivel, setNivel] = useState(0);

  return (
    <>
      <div style={{fontSize: `calc(1em + ${nivel * PASSO}px)`}}>{children}</div>
      <div className={styles.controles}>
        <button
          type="button"
          className={styles.botao}
          aria-label="Aumentar fonte"
          onClick={() => setNivel((n) => Math.min(n + 1, LIMITE))}>
          A+
        </button>
        <button
          type="button"
          className={styles.botao}
          aria-label="Diminuir fonte"
          onClick={() => setNivel((n) => Math.max(n - 1, -LIMITE))}>
          A-
        </button>
      </div>
    </>
  );
}
