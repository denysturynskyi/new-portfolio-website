import type { Metadata } from 'next';
import { CaseChapter, CaseFacts, CaseHero, CaseList, CaseNav, CaseOutcome, CaseShot, CaseSplit, CASE_LINKS } from '../../v5-case';
import { NoteSection, SectionTitle, V5Shell } from '../../v5-shell';

// V5 case page with the sticky text Denys picked on 2027-01-02. Facts: docs/cases/active-lens.md.
export const metadata: Metadata = {
  title: 'Active Lens AI — Denys Turynskyi',
};

const img = (name: string) => `/assets/v5/active-lens/${name}.webp`;

const LIVE = 'https://www.activelens.ai/';

const META: Array<[string, string]> = [
  ['Role', 'Product Designer'],
  ['Timeline', '1 month'],
  ['Team', 'Product Owner, Design Lead, Developer, Brand Designer, Motion Designer'],
  ['Scope', 'Product redesign, UX architecture, AI features, Interaction design, Design system'],
];

const STEPS = {
  discovery: {
    title: 'I looked for the UX problems before changing the interface',
    text: 'I started with stakeholder interviews, an audit of the existing desktop app, and a review of the main product flows. Then I mapped what users need before, during and after a meeting.',
  },
  research: {
    title: 'Other tools had gaps in the live-meeting experience',
    text: 'I reviewed Otter, Fireflies, Fathom, Granola and Avoma: live transcription, meeting intelligence, AI assistance, and post-call workflows.',
  },
  validation: {
    title: 'The founder and Design Lead reviewed the main flows',
    text: 'Their feedback helped refine product logic and interaction details. I also checked with development that the interactions were feasible before final handoff.',
  },
};

function Step({ title, text }: { title: string; text: string }) {
  return (
    <div className="v5-step-text">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

const OUTCOME = [
  { icon: 'compass', title: 'Clearer structure', text: 'More predictable navigation and screen behavior' },
  { icon: 'workflow', title: 'Simpler workflows', text: '2-3 core flows substantially redesigned' },
  { icon: 'mic-sparkle', title: 'Live assistance', text: '4 AI capabilities designed for live meetings' },
  { icon: 'toy-brick', title: 'Scalable foundation', text: 'New design system built from scratch' },
] as const;

export default function ActiveLensCase() {
  return (
    <V5Shell current="case" path="/work/active-lens">
      <CaseHero
        title="Active Lens AI"
        subtitle="AI call assistant"
        liveUrl={LIVE}
        work="active-lens"
        nav={<CaseNav cases={CASE_LINKS} current="active-lens" />}
      />

      <div className="v5-chapters" id="case-content">
        <section id="overview" className="v5-chapter v5-chapter-intro" aria-labelledby="overview-title">
          <div className="v5-chapter-lead">
            <SectionTitle title="Overview" subtitle="From passive summaries to real-time intelligence" id="overview-title" />
            <p>
              Active Lens is a desktop AI meeting assistant that records and transcribes calls, generates notes, and
              turns conversations into actionable next steps. I redesigned the existing product experience and
              explored how AI could become useful during the conversation, and not only after it.
            </p>
          </div>
          <CaseFacts items={META} />
        </section>

        <CaseChapter
          id="starting-point"
          title="Starting point"
          subtitle="The existing app was hard to navigate"
          text={
            <CaseList
              items={[
                'Key areas were hard to discover',
                'Popups and full windows were mixed without a predictable pattern',
                'Naming and structure made orientation harder',
                'Key actions required avoidable steps',
              ]}
            />
          }
        >
          <CaseShot kind="plate" src={img('audit')} width={1800} height={1020} alt="Screens of the old app with notes: inconsistency, overlayers, errors, no clear hierarchy, no design system" />
        </CaseChapter>

        <CaseChapter
          id="navigation"
          title="Navigation"
          subtitle="Key destinations became directly accessible"
          text={
            <p>
              I rebuilt the navigation around a clearer hierarchy, removed hidden paths, and standardized how users
              moved between screens.
            </p>
          }
        >
          <CaseShot src={img('navigation')} width={1417} height={888} alt="New navigation: the Active Board with steps for summary, task and email" />
        </CaseChapter>

        <CaseChapter
          id="live-call"
          title="Live call"
          subtitle="AI became useful during the call, not only after it"
          text={
            <>
              <p>
                Active Lens was already useful after meetings. The bigger opportunity was making that intelligence
                available while the conversation was happening.
              </p>
              <CaseList
                items={[
                  'Voice-controlled AI assistance',
                  'Participant recognition using CRM and web context',
                  'Entity detection for companies, events, and dates',
                  'Real-time action suggestions',
                ]}
              />
            </>
          }
        >
          <CaseShot src={img('live-start')} width={1417} height={888} alt="Start of a live call: the app searches the web for the participants" />
          <CaseShot src={img('live-found')} width={1417} height={888} alt="Later in the call: participants, a company and an event are recognized" />
        </CaseChapter>

        <CaseChapter
          id="actions"
          title="Actions"
          subtitle="Important moments turn into actions users review"
          text={
            <p>
              From updating CRM information and creating tasks to scheduling follow-ups or working with AI-generated
              content.
            </p>
          }
        >
          <CaseShot src={img('actions')} width={1417} height={918} alt="A hint during the call: action detected, go to Active Board" />
          <div className="v5-shot-pair">
            <CaseShot kind="detail" src={img('crm')} width={776} height={370} alt="Suggested CRM updates with previous and new values" />
            <CaseShot kind="detail" src={img('ask')} width={471} height={840} alt="Ask Anything chat: the user changes the steps and sends a summary to Slack" />
          </div>
        </CaseChapter>

        <CaseChapter
          id="design-system"
          title="Design system"
          subtitle="One system for light and dark interfaces"
          text={
            <p>
              Alongside the redesign, I created a new design system to bring consistency to the existing product and
              provide a scalable foundation for new AI functionality.
            </p>
          }
        >
          <CaseShot kind="plate" src={img('design-system')} width={1800} height={1020} alt="Design system: colors, typography and components in light and dark mode" />
        </CaseChapter>

        <CaseChapter
          id="process"
          title="Process"
          subtitle="How I got to these decisions"
          text={<Step {...STEPS.discovery} />}
          more={
            <CaseSplit
              text={
                <>
                  <Step {...STEPS.research} />
                  <Step {...STEPS.validation} />
                </>
              }
            >
              <CaseShot kind="doc" src={img('research')} width={1632} height={904} alt="Comparison of Otter, Fireflies, Fathom, Granola and Avoma: primary focus, key strengths and takeaways" />
            </CaseSplit>
          }
        >
          <CaseShot kind="doc" src={img('jobs')} width={1739} height={695} alt="User needs and opportunities before, during and after the meeting" />
        </CaseChapter>

        <CaseOutcome id="outcome" title="Outcome" subtitle="The redesign and new AI capabilities were released" items={[...OUTCOME]} />
      </div>

      <NoteSection
        id="note"
        title="Enjoyed it, might say"
        subtitle="Short note"
        text={[
          'One month, a messy desktop app, and a founder ready for a full rethink. Week by week it stopped feeling like a maze.',
          'Best part: an AI that helps during the call, not after. Seeing it suggest a follow-up mid-conversation felt like meeting a new colleague.',
        ]}
      />
    </V5Shell>
  );
}
