import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import TeachingTeam from '@site/src/components/TeachingTeam';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={styles.codePattern} aria-hidden="true">
        <span>{'</>'}</span>
        <span>{'{ }'}</span>
        <span>01</span>
        <span>{'//'}</span>
        <span>{'&&'}</span>
        <span>{'</>'}</span>
        <span>{'{ }'}</span>
        <span>101</span>
        <span>{'//'}</span>
        <span>{'&&'}</span>
        <span>{'{ }'}</span>
        <span>01</span>
        <span>{'</>'}</span>
        <span>{'&&'}</span>
        <span>{'//'}</span>
      </div>
      <div className={clsx('container', styles.heroContainer)}>
        <div className={styles.heroContent}>
          {/* Left Column: Heading & CTAs */}
          <div className={styles.heroLeft}>
            <Heading as="h1" className={styles.heroTitle}>
              Praktikum <span className={styles.highlightText}>Konsep Pemrograman</span>
            </Heading>

            <p className={styles.heroSubtitle}>
              Media pembelajaran dan eksplorasi untuk Praktikum Konsep Pemrograman,
              digunakan untuk akses Materi dan Penugasasn.
            </p>

            <div className={styles.heroButtons}>
              <Link
                className={clsx('button button--primary button--lg', styles.btnPrimary)}
                to="/docs/materi/pengantar">
                <span className={styles.btnIcon}>&gt;_</span> Mulai Belajar
              </Link>
              <Link
                className={clsx('button button--secondary button--lg', styles.btnSecondary)}
                to="https://classroom.google.com/h/tv">
                Penugasan
              </Link>
            </div>

            {/* Terminal quick snippet */}
            <div className={styles.terminalQuickBar}>
              <span className={styles.terminalPrompt}>$</span>
              <code className={styles.terminalCommand}>gcc -Wall -O2 main.c -o kp26 &amp;&amp; ./kp26</code>
              <span className={styles.terminalTag}>C99</span>
            </div>
          </div>

          {/* Right Column: Code Editor Window */}
          <div className={styles.heroRight}>
            <div className={styles.codeEditor}>
              {/* Window Header */}
              <div className={styles.editorHeader}>
                <div className={styles.windowControls}>
                  <span className={clsx(styles.windowDot, styles.dotClose)} />
                  <span className={clsx(styles.windowDot, styles.dotMinimize)} />
                  <span className={clsx(styles.windowDot, styles.dotExpand)} />
                </div>
                <div className={styles.editorTabs}>
                  <div className={styles.activeTab}>
                    <span className={styles.fileIcon}>C</span>
                    <span>main.c</span>
                  </div>
                </div>
                <div className={styles.editorMeta}>
                  <span className={styles.statusIndicator}>● Ready</span>
                </div>
              </div>

              {/* Code Body */}
              <div className={styles.editorBody}>
                <div className={styles.lineNumbers}>
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                  <span>7</span>
                  <span>8</span>
                  <span>9</span>
                  <span>10</span>
                  <span>11</span>
                </div>
                <pre className={styles.codeSnippet}>
                  <code>
                    <span className={styles.tokenDirective}>#include</span>{' '}
                    <span className={styles.tokenString}>&lt;stdio.h&gt;</span>{'\n'}
                    <span className={styles.tokenDirective}>#include</span>{' '}
                    <span className={styles.tokenString}>&lt;stdlib.h&gt;</span>{'\n\n'}
                    <span className={styles.tokenKeyword}>int</span>{' '}
                    <span className={styles.tokenFunction}>main</span>(
                    <span className={styles.tokenKeyword}>void</span>) {'{\n'}
                    {'    '}<span className={styles.tokenComment}>// Initialize Praktikum KP26</span>{'\n'}
                    {'    '}<span className={styles.tokenFunction}>printf</span>(
                    <span className={styles.tokenString}>"Hello, KP26 Engineers!\n"</span>);{'\n'}
                    {'    '}<span className={styles.tokenFunction}>printf</span>(
                    <span className={styles.tokenString}>"Status: Ready to Code 🚀\n"</span>);{'\n\n'}
                    {'    '}<span className={styles.tokenKeyword}>return</span>{' '}
                    <span className={styles.tokenNumber}>0</span>;{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>

              {/* Console Output Drawer */}
              <div className={styles.editorFooter}>
                <div className={styles.consoleHeader}>
                  <span className={styles.consoleTitle}>TERMINAL</span>
                  <span className={styles.consoleStatus}>gcc 13.2.0 • bash</span>
                </div>
                <div className={styles.consoleOutput}>
                  <div className={styles.consoleLine}>
                    <span className={styles.promptSign}>&gt;</span> ./kp26
                  </div>
                  <div className={clsx(styles.consoleLine, styles.outputHighlight)}>
                    Hello, KP26 Engineers!
                  </div>
                  <div className={styles.consoleLine}>
                    Status: Ready to Code 🚀 <span className={styles.cursor}>█</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Praktikum KP26 Material Website">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <TeachingTeam />
      </main>
    </Layout>
  );
}
