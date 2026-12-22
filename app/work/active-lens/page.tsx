import { TypeText } from '../../v5-type';
import type { Metadata } from 'next';
import { CaseCards, CaseHero, CaseImage, CaseList, CaseNav, CaseText, type CaseLink } from '../../v5-case';
import { CaseSidebar } from '../../v5-home';
import { NoteSection, V5Shell } from '../../v5-shell';

// V5 case page, text as in Figma "Case Active Lens AI" (936:689).
export const metadata: Metadata = {
  title: 'Active Lens AI — Denys Turynskyi',
};

const img = (name: string) => `/assets/active-lens-${name}.png`;

const cases: CaseLink[] = [
  { id: 'active-lens', label: 'Active Lens AI', logo: '/assets/v5/case-logo-active-lens.svg', href: '/work/active-lens' },
  { id: 'viber', label: 'Coming soon', logo: '/assets/v5/case-logo-viber.svg' },
  { id: 'fairo', label: 'Fairo', logo: '/assets/v5/case-logo-raiffeisen.svg', href: '/work/fairo' },
  { id: 'genfeed', label: 'genFEED', logo: '/assets/v5/case-logo-genfeed.png', href: '/work/genfeed' },
  { id: 'retireus', label: 'RetireUS', logo: '/assets/v5/case-logo-retireus.svg', href: '/work/retireus' },
  { id: 'cryptobiz', label: 'CryptoBiz', logo: '/assets/v5/logo-cryptobiz.svg', href: '/work/cryptobiz' },
];

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'what-i-did', label: 'What I did' },
  { id: 'process', label: 'Process' },
  { id: 'discovery', label: 'Discovery & Audit' },
  { id: 'research', label: 'Competitive Research' },
  { id: 'user-jobs', label: 'User Jobs' },
  { id: 'principles', label: 'Design Principles' },
  { id: 'decisions', label: 'Key Product Decisions' },
  { id: 'design-system', label: 'Design System' },
  { id: 'validation', label: 'Validation' },
  { id: 'final', label: 'Final Experience' },
];

const LIVE = 'https://www.activelens.ai/';

export default function ActiveLensCase() {
  return (
    <V5Shell current="work" path="/work/active-lens">
      <CaseHero
        title="Active Lens AI"
        subtitle="AI call assistant"
        liveUrl={LIVE}
        image="/assets/v5/active-lens-hero.webp"
        imagePosition="50% 4.8%"
        nav={<CaseNav cases={cases} current="active-lens" />}
      />

      <div className="v5-case-wrap" id="case-content">
        <CaseSidebar items={sections} />
        <div className="v5-case">
        <section id="overview" className="v5-case-section v5-case-section-intro">
          <div className="v5-case-intro">
            <div>
              <h2 className="v5-case-h1"><TypeText text="Overview" /></h2>
              <p>Redesigning an AI meeting assistant from passive summaries to real-time intelligence.</p>
            </div>
            <p>
              Active Lens is a desktop AI meeting assistant that records and transcribes calls, generates notes, and
              turns conversations into actionable next steps. I redesigned the existing product experience and explored
              how AI could become useful during the conversation, and not only after it.
            </p>
            <dl className="v5-case-meta">
              <div className="v5-case-meta-row">
                <div>
                  <dt>Role</dt>
                  <dd>Product Designer</dd>
                </div>
                <div>
                  <dt>Live</dt>
                  <dd>
                    <a href={LIVE} target="_blank" rel="noopener noreferrer">View Live</a>
                  </dd>
                </div>
              </div>
              <div className="v5-case-meta-row">
                <div>
                  <dt>Scope</dt>
                  <dd>Product redesign, UX architecture, AI features, Interaction design, Design system</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>Product Owner, Product Designer, Developer, Brand Designer, Motion Designer</dd>
                </div>
              </div>
            </dl>
          </div>
          <CaseImage src={img('overview')} alt="Active Lens live call screen on a tablet" />
        </section>

        <section id="what-i-did" className="v5-case-section">
          <CaseText title="What I did">
            <p>I worked across the core product experience, from fixing foundational UX issues to designing new AI-powered interactions.</p>
            <CaseList
              items={[
                'Audited the existing desktop experience and identified key UX issues;',
                'Restructured navigation and simplified core product flows;',
                'Redesigned the desktop application and established consistent interaction patterns;',
                'Designed new real-time AI experiences for live meetings;',
                'Explored participant recognition, contextual intelligence, and AI-powered actions;',
                'Built a scalable design system for existing and future product features.',
              ]}
            />
          </CaseText>
          <CaseCards
            items={[
              ['1 month', 'Project timeline'],
              ['1 Product Designer', 'End-to-end design ownership'],
              ['2-3 core flows', 'Substantially redesigned'],
              ['4 AI capabilities', 'Designed for live meetings'],
            ]}
          />
        </section>

        <section id="process" className="v5-case-section">
          <CaseText title="From understanding the existing product to shipping the redesign">
            <p>
              I started by understanding how the product worked today, then moved from identifying friction to
              restructuring the experience, exploring new AI capabilities, and refining the solution with the team.
            </p>
          </CaseText>
          <CaseImage src={img('process')} alt="Project process" />
        </section>

        <section id="discovery" className="v5-case-section">
          <CaseText title="Discovery & Audit">
            <p>
              I started with stakeholder interviews, an audit of the existing desktop app, and a review of the main
              product flows. The goal was to understand the underlying UX problems before changing the interface.
            </p>
          </CaseText>
          <CaseCards
            items={[
              ['Confusing navigation', 'Product was difficult to discover or accessible only through indirect actions.'],
              ['Inconsistent behavior', 'Popups and full-window experiences were mixed without a predictable pattern.'],
              ['Unclear hierarchy', 'Naming, structure, and transitions made orientation harder than necessary.'],
              ['Unnecessary friction', 'Key actions depended on other screens or required avoidable steps.'],
            ]}
          />
          <CaseImage src={img('audit')} alt="Audit of the existing app" />
        </section>

        <section id="research" className="v5-case-section">
          <CaseText title="Competitive Research">
            <p>
              I reviewed competing AI meeting tools to understand how they approached live transcription, meeting
              intelligence, AI assistance, and post-call workflows.
            </p>
            <p>
              The research helped identify established patterns, gaps in the live-meeting experience, and opportunities
              for Active Lens to provide useful intelligence while the conversation was still happening.
            </p>
          </CaseText>
          <CaseImage src={img('competitive')} alt="Competitive research" />
        </section>

        <section id="user-jobs" className="v5-case-section">
          <CaseText title="User Jobs & Experience Map">
            <p>
              Instead of treating individual screens as separate experiences, I mapped the product around three key
              moments and the main job users need to accomplish in each one.
            </p>
          </CaseText>
          <CaseCards
            columns={3}
            items={[
              ['Before the meeting', 'Prepare quickly and access relevant participant or client context.'],
              ['During the meeting', 'Stay focused while capturing information and getting useful assistance.'],
              ['After the meeting', 'Review what happened and turn it into clear next actions.'],
            ]}
          />
          <CaseImage src={img('user-jobs')} alt="User jobs and experience map" />
        </section>

        <section id="principles" className="v5-case-section">
          <CaseText title="Design Principles">
            <p>Principles that guided the redesign.</p>
          </CaseText>
          <CaseCards
            items={[
              ['Make navigation predictable', 'Users should always understand where they are and how to reach key areas.'],
              ['Keep AI contextual', 'Surface information when it becomes relevant instead of making users search.'],
              ['Reduce distraction on calls', 'AI should support the conversation, not compete with it.'],
              ['Keep users in control', 'AI can suggest and automate, but important actions - reviewable.'],
            ]}
          />
        </section>

        <section id="decisions" className="v5-case-section">
          <CaseText title="Key Product Decisions">
            <p>
              The redesign focused on fixing the core UX first, then using that stronger foundation to introduce new
              real-time AI capabilities.
            </p>
          </CaseText>
          <div className="v5-case-decisions">
            <div className="v5-case-decision">
              <CaseText>
                <p className="v5-case-lead">Rebuilding the navigation</p>
                <p>
                  I rebuilt the navigation around a clearer hierarchy, removed hidden paths, and standardized how users
                  moved between screens. Key destinations became directly accessible, screen behavior became more
                  predictable, and dependencies between different parts of the product were reduced.
                </p>
              </CaseText>
              <CaseImage src={img('navigation')} alt="New navigation" />
            </div>
            <div className="v5-case-decision">
              <CaseText>
                <p className="v5-case-lead">Bringing AI into the live call</p>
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
              </CaseText>
              <CaseImage src={img('live-ai')} alt="Live AI during a call" />
            </div>
            <div className="v5-case-decision">
              <CaseText>
                <p className="v5-case-lead">Turning context into action</p>
                <p>
                  The goal was not only to surface information, but to make it useful. Active Lens could recognize
                  important moments during a conversation and turn them into actions users could review - from updating
                  CRM information and creating tasks to scheduling follow-ups or working with AI-generated content.
                </p>
              </CaseText>
              <CaseImage src={img('actions')} alt="AI actions" />
            </div>
          </div>
        </section>

        <section id="design-system" className="v5-case-section">
          <CaseText title="Design System">
            <p>
              Alongside the redesign, I created a new design system to bring consistency to the existing product and
              provide a scalable foundation for new AI functionality.
            </p>
            <CaseList
              items={[
                'Reusable components',
                'Consistent interaction patterns',
                'Clear states and behaviors',
                'Light and dark interfaces',
                'Shared visual rules across the product',
              ]}
            />
            <p>
              This gave design and development a common system for evolving the product without introducing new
              inconsistencies.
            </p>
          </CaseText>
          <CaseImage src={img('design-system')} alt="Design system" />
        </section>

        <section id="validation" className="v5-case-section">
          <CaseText title="Validation & Iteration">
            <p>
              I reviewed the main flows and design decisions with the founder and Design Lead throughout the project.
              Their feedback helped refine product logic, interaction details, and how the new AI functionality fit into
              the existing experience.
            </p>
            <p>
              I also worked closely with development to make sure the proposed interactions were technically feasible
              before final handoff. The redesigned experience was then implemented and shipped to production.
            </p>
          </CaseText>
          <div className="v5-case-images">
            <CaseImage src={img('final-1')} alt="Final design, screen 1" />
            <CaseImage src={img('final-2')} alt="Final design, screen 2" />
            <CaseImage src={img('final-3')} alt="Final design, screen 3" />
          </div>
        </section>

        <section id="final" className="v5-case-section">
          <CaseText title="Final Experience & Outcome">
            <div>
              <p>The final product connected the experience across three key moments:</p>
              <CaseList
                items={[
                  'Before - prepare and access relevant context',
                  'During - capture the conversation and get real-time AI assistance',
                  'After - turn the meeting into notes, decisions, and actions',
                ]}
              />
            </div>
          </CaseText>
          <CaseCards
            items={[
              ['Clearer structure', 'More predictable navigation and screen behavior'],
              ['Simpler workflows', 'Core product flows restructured and streamlined'],
              ['Scalable foundation', 'New design system built from scratch'],
              ['Shipped product', 'Redesign and new AI capabilities were released'],
            ]}
          />
        </section>
        </div>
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
