import React from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import manifest from '@site/src/generated/source-code-manifest.json';

import styles from './styles.module.css';

type SourceCodeManifest = Record<string, Record<string, string>>;

export default function SourceCodeLinks(): React.ReactNode {
  const {metadata} = useDoc();
  const sourceManifest = manifest as SourceCodeManifest;
  const weekMatch = metadata.permalink.match(/\/materi\/(week\d+)(?:\/|$)/i);
  const week = weekMatch?.[1].toLowerCase();
  const links = week ? sourceManifest[week] : undefined;

  if (!links || Object.keys(links).length === 0) {
    return null;
  }

  return (
    <aside className={styles.container} aria-label="Source code">
      <span className={styles.label}>Source code:</span>
      <div className={styles.links}>
        {Object.entries(links).map(([className, url]) => (
          <a
            className={styles.link}
            href={url}
            key={className}
            target="_blank"
            rel="noopener noreferrer">
            Source Code {className}
          </a>
        ))}
      </div>
    </aside>
  );
}