import React, {type ComponentProps, type ReactNode} from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import Conceito from '@site/src/components/Conceito';
import AjusteFonte from '@site/src/components/AjusteFonte';
import Autores from '@site/src/components/Autores';

const LiOriginal = MDXComponents.li ?? 'li';

/** Associa o texto do item à caixa de seleção: clicar no texto também marca. */
function Li({children, ...props}: ComponentProps<'li'>): ReactNode {
  const ehTarefa = props.className?.includes('task-list-item');
  return (
    <LiOriginal {...props}>
      {ehTarefa ? <label>{children}</label> : children}
    </LiOriginal>
  );
}

/** Por padrão as caixas de "- [ ]" vêm desabilitadas; aqui elas são clicáveis. */
function Input({disabled, checked, ...props}: ComponentProps<'input'>): ReactNode {
  return props.type === 'checkbox' ? (
    <input {...props} defaultChecked={checked} />
  ) : (
    <input {...props} disabled={disabled} checked={checked} />
  );
}

// Componentes disponíveis em todos os arquivos de docs/, sem precisar de import.
export default {
  ...MDXComponents,
  li: Li,
  input: Input,
  Conceito,
  AjusteFonte,
  Autores,
};
