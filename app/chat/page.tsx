import type { Metadata } from 'next';
import { chat } from '../v5-content';
import { SectionTitle, V5Shell } from '../v5-shell';
import { ChatClient, ChatRobot } from './chat-client';

export const metadata: Metadata = {
  title: 'Ask AI — Denys Turynskyi',
};

export default function ChatPage() {
  return (
    <V5Shell current="chat" path="/chat" footer={false}>
      <section className="v5-hero v5-chat" aria-labelledby="v5-chat-h">
        <SectionTitle title={chat.title} subtitle={chat.subtitle} as="h1" id="v5-chat-h" />
        <ChatClient />
      </section>
      <ChatRobot />
    </V5Shell>
  );
}
