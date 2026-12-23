import React, {type ReactNode} from 'react';
import Details from '@theme/Details';

type Props = {
  /** Identificador único na página. */
  id: string;
  children: ReactNode;
};

/** Bloco expansível "Conceito 📖" com a explicação de um tópico. */
export default function Conceito({id, children}: Props): ReactNode {
  return (
    <Details
      id={id}
      summary={
        <summary>
          Conceito <span aria-hidden="true">📖</span>
        </summary>
      }>
      {children}
    </Details>
  );
}
