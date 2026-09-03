import {useState, type ReactNode} from 'react';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

export type TeamMember = {
  name: string;
  role: string;
  badge?: string;
  avatar?: string;
  githubUsername?: string;
  bio?: string;
  socials?: {
    email?: string;
    github?: string;
    linkedin?: string;
    instagram?: string;
    website?: string;
  };
};

export interface TeachingTeamProps {
  title?: string;
  subtitle?: string;
  sectionBadge?: string;
  members?: TeamMember[];
}

export const DEFAULT_TEACHING_TEAM: TeamMember[] = [
  {
    name: 'Ikhsan Raditya',
    role: 'Asisten A',
    bio: 'Dosen pengampu mata kuliah Konsep Pemrograman Semester Ganjil 2026/2027.',
    socials: {
      github: 'https://github.com/Ikkaru',
      email: 'ikhsanradityan@student.uns.ac.id',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    name: 'Ahmad Fahmi Haykal',
    role: 'Asistent A',
    bio: 'Koordinator praktikum, penyusun silabus, serta penanggung jawab materi dan penugasan.',
    socials: {
      github: 'https://github.com/Hay121',
      linkedin: 'https://linkedin.com',
      email: 'mailto:koordinator@universitas.ac.id',
    },
  },
  {
    name: 'Okto Ramadhan',
    role: 'Asisten B',
    bio: 'Pendamping sesi praktikum lab dan evaluasi penugasan mahasiswa.',
    socials: {
      github: 'https://github.com/oktoramadhan',
      instagram: 'https://instagram.com',
      email: 'mailto:asisten1@universitas.ac.id',
    },
  },
  {
    name: 'Imam Alfandiyansa',
    role: 'Asisten B ',
    bio: 'Pendamping sesi praktikum lab dan diskusi teknis pemrograman bahasa C.',
    socials: {
      github: 'https://github.com/imamalfandiyansa',
      linkedin: 'https://linkedin.com',
      email: 'mailto:asisten2@universitas.ac.id',
    },
  },
];

function getInitials(name: string): string {
  const clean = name.replace(/^(Dr\.|Prof\.|Ir\.)\s*/gi, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function SocialIcons({socials}: {socials?: TeamMember['socials']}) {
  if (!socials) return null;

  return (
    <div className={styles.socialList}>
      {socials.github && (
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialBtn}
          title="GitHub"
          aria-label="GitHub">
          <svg className={styles.socialIcon} viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
      )}
      {socials.linkedin && (
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialBtn}
          title="LinkedIn"
          aria-label="LinkedIn">
          <svg className={styles.socialIcon} viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>
      )}
      {socials.instagram && (
        <a
          href={socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialBtn}
          title="Instagram"
          aria-label="Instagram">
          <svg className={styles.socialIcon} viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </a>
      )}
      {socials.email && (
        <a
          href={socials.email.startsWith('mailto:') ? socials.email : `mailto:${socials.email}`}
          className={styles.socialBtn}
          title="Email"
          aria-label="Email">
          <svg className={styles.socialIcon} viewBox="0 0 24 24">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
        </a>
      )}
      {socials.website && (
        <a
          href={socials.website}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialBtn}
          title="Website"
          aria-label="Website">
          <svg className={styles.socialIcon} viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </a>
      )}
    </div>
  );
}

function extractGithubUsername(githubUrlOrHandle?: string): string | null {
  if (!githubUrlOrHandle) return null;
  const trimmed = githubUrlOrHandle.trim().replace(/\/+$/, '');

  // Format URL: https://github.com/username atau github.com/username
  const urlMatch = trimmed.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_-]+)/i);
  if (urlMatch && urlMatch[1]) {
    const user = urlMatch[1];
    if (user.toLowerCase() !== 'github') return user;
    return null;
  }

  // Format handle: @username atau username langsung
  const handleMatch = trimmed.match(/^@?([a-zA-Z0-9_-]+)$/);
  if (handleMatch && handleMatch[1]) {
    const user = handleMatch[1];
    if (user.toLowerCase() !== 'github') return user;
  }

  return null;
}

function getAvatarUrl(member: TeamMember): string | null {
  if (member.avatar) return member.avatar;

  const username = member.githubUsername
    ? member.githubUsername.replace(/^@/, '')
    : extractGithubUsername(member.socials?.github);

  if (username) {
    return `https://github.com/${username}.png?size=400`;
  }

  return null;
}

function MemberCard({member}: {member: TeamMember}) {
  const [imgError, setImgError] = useState(false);
  const avatarUrl = getAvatarUrl(member);

  return (
    <div className={styles.card}>
      <div className={styles.avatarWrapper}>
        {avatarUrl && !imgError ? (
          <img
            src={avatarUrl}
            alt={member.name}
            className={styles.avatarImg}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={styles.avatarFallback} aria-hidden="true">
            {getInitials(member.name)}
          </div>
        )}
      </div>

      <Heading as="h3" className={styles.memberName}>
        {member.name}
      </Heading>

      <div className={styles.memberRole}>{member.role}</div>

      {member.bio && <p className={styles.memberBio}>{member.bio}</p>}

      <SocialIcons socials={member.socials} />
    </div>
  );
}

export default function TeachingTeam({
  title = 'Teaching Assitant Team',
  subtitle = 'Tim Asisten Praktikum Konsep Pemrograman 2026/2027',
  sectionBadge,
  members = DEFAULT_TEACHING_TEAM,
}: TeachingTeamProps): ReactNode {
  return (
    <section className={styles.teamSection}>
      <div className="container">
        <div className={styles.teamHeader}>
          {sectionBadge && <span className={styles.sectionBadge}>{sectionBadge}</span>}
          <Heading as="h2" className={styles.teamTitle}>
            {title}
          </Heading>
          {subtitle && <p className={styles.teamSubtitle}>{subtitle}</p>}
        </div>

        <div className={styles.teamGrid}>
          {members.map((member, idx) => (
            <MemberCard key={`${member.name}-${idx}`} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
