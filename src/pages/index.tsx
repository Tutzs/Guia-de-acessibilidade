import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Recursos from '@site/src/components/Recursos';
import styles from './index.module.css';

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Início" description={siteConfig.tagline}>
      <header className={clsx('hero hero--primary', styles.hero)}>
        <div className="container">
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">{siteConfig.tagline}</p>
          <div className={styles.botoes}>
            <Link className="button button--secondary button--lg" to="/introducao">
              Começar a ler
            </Link>
            <Link className="button button--secondary button--lg" to="/topics">
              Ver os tópicos
            </Link>
          </div>
        </div>
      </header>
      <main>
        <Recursos />
      </main>
    </Layout>
  );
}
