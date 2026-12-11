import type { ReactNode } from 'react';
import { FooterClock } from '../footer-clock';
import { ThemeControls } from '../theme-controls';
import { BackButton } from './back-button';
import { CopyLinkButton } from './active-lens/case-study-client';

export function CaseStudyHeader() {
  return (
    <header className="case-header">
      <div className="case-header-actions">
        <BackButton />
        <ThemeControls />
      </div>
      <CopyLinkButton />
    </header>
  );
}

export function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="info-card">
      <p>{title}</p>
      <p>{body}</p>
    </article>
  );
}

export function SectionHeading({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="case-heading">
      <h2>{title}</h2>
      <div className="case-body">{children}</div>
    </div>
  );
}

export function CaseStudyFooter() {
  return (
    <footer className="case-footer">
      <span>© 2026</span>
      <FooterClock />
    </footer>
  );
}
