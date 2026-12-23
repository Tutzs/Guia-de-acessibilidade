import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type Recurso = {titulo: string; para: string; descricao: string; icone: ReactNode};

const RECURSOS: Recurso[] = [
  {
    titulo: 'Guia de Desenvolvimento',
    para: '/topics',
    descricao:
      'Listas de verificação sobre navegação, design, HTML, testes, textos, formulários e modais.',
    icone: <path d="M9 6h12M9 12h12M9 18h12M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" />,
  },
  {
    titulo: 'Heurísticas',
    para: '/heuristicas',
    descricao:
      'Princípios gerais que ajudam a identificar problemas e melhorar a usabilidade de interfaces.',
    icone: (
      <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.800 10.600c.8.7.8 1.400.8 2.400h6c0-1 0-1.700.8-2.400A6 6 0 0 0 12 3z" />
    ),
  },
  {
    titulo: 'Ferramentas',
    para: '/ferramentas',
    descricao:
      'Leitores de tela, verificadores de contraste e outras ferramentas para testar a acessibilidade.',
    icone: <path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.200 15.200 21 21M8 10.500l2 2 3.500-3.500" />,
  },
];

/** Três destaques da página inicial, um para cada parte do guia. */
export default function Recursos(): ReactNode {
  return (
    <section className={styles.recursos}>
      <div className="container">
        <div className="row">
          {RECURSOS.map(({titulo, para, descricao, icone}) => (
            <div key={para} className="col col--4 text--center padding-horiz--md">
              <svg className={styles.icone} viewBox="0 0 24 24" aria-hidden="true">
                {icone}
              </svg>
              <Heading as="h2" className={styles.titulo}>
                <Link to={para}>{titulo}</Link>
              </Heading>
              <p>{descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
