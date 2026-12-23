import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const AUTORES = [
  {nome: 'Arthur Sousa', usuario: 'Tutzs', id: 110691207},
  {nome: 'Danilo Naves', usuario: 'DaniloNavesS', id: 89321536},
  {nome: 'Ian Costa', usuario: 'iancostag', id: 146049457},
  {nome: 'José André', usuario: 'joseandre25', id: 98027989},
  {nome: 'Mateus Santos', usuario: '14luke08', id: 119440440},
];

/** Cartões com a foto e o GitHub de cada autor. */
export default function Autores(): ReactNode {
  return (
    <ul className={styles.lista}>
      {AUTORES.map(({nome, usuario, id}) => (
        <li key={usuario} className="card">
          <Link className={styles.autor} href={`https://github.com/${usuario}`}>
            <img
              className="avatar__photo avatar__photo--xl"
              src={`https://avatars.githubusercontent.com/u/${id}?v=4`}
              alt=""
            />
            <span>{nome}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
