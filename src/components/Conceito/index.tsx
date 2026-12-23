import React, {useState, type ReactNode} from 'react';
import styles from './styles.module.css';

type Props = {
  /** Identificador único na página. */
  id: string;
  /** Dica exibida ao passar o mouse sobre o botão. */
  titulo: string;
  children: ReactNode;
};

/** Botão "Conceito 📖" que mostra ou esconde a explicação de um tópico. */
export default function Conceito({id, titulo, children}: Props): ReactNode {
  const [aberto, setAberto] = useState(false);

  return (
    <div className={styles.conceito}>
      <button
        type="button"
        title={titulo}
        className={styles.botao}
        aria-expanded={aberto}
        aria-controls={id}
        onClick={() => setAberto(!aberto)}>
        Conceito <span aria-hidden="true">📖</span>
      </button>
      <div id={id} className={styles.texto} hidden={!aberto}>
        {children}
      </div>
    </div>
  );
}
