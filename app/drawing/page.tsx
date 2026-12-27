import type { Metadata } from 'next';
import '../v5.css';
import { DrawingView } from './drawing-view';

/* Opened from the email that the Contact pad sends. Not linked from the site. */
export const metadata: Metadata = {
  title: 'Drawing — Denys Turynskyi',
  robots: { index: false, follow: false },
};

export default function DrawingPage() {
  return <DrawingView />;
}
