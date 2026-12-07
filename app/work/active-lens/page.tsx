import {
  CaseStudyImage,
  ImageSlider,
  SidebarNavigation,
} from './case-study-client';
import {
  CaseStudyFooter,
  CaseStudyHeader,
  InfoCard,
  SectionHeading,
} from '../case-study-layout';

const activeLensSections = [
  ['overview', 'Overview'],
  ['what-i-did', 'What I did'],
  ['process', 'Process'],
  ['discovery-audit', 'Discovery & Audit'],
  ['competitive-research', 'Competitive Research'],
  ['user-jobs', 'User Jobs'],
  ['design-principles', 'Design Principles'],
  ['key-decisions', 'Key Product Decisions'],
  ['design-system', 'Design System'],
  ['validation', 'Reviews & Handoff'],
  ['final-experience', 'Final Experience'],
] as const;

const activeLensImages = {
  overview: '/assets/active-lens-overview.png',
  process: '/assets/active-lens-process.png',
  audit: '/assets/active-lens-audit.png',
  competitive: '/assets/active-lens-competitive.png',
  userJobs: '/assets/active-lens-user-jobs.png',
  navigation: '/assets/active-lens-navigation.png',
  liveAi: '/assets/active-lens-live-ai.png',
  actions: '/assets/active-lens-actions.png',
  designSystem: '/assets/active-lens-design-system.png',
  final: [
    '/assets/active-lens-final-1.png',
    '/assets/active-lens-final-2.png',
    '/assets/active-lens-final-3.png',
  ],
};

export default function ActiveLensCaseStudy() {
  return (
    <div className="case-page">
      <CaseStudyHeader />

      <div className="case-sidebar-positioner">
        <SidebarNavigation sections={activeLensSections} />
      </div>

      <main className="case-sections">
        <section className="case-section case-overview" id="overview">
          <div className="case-intro">
            <div className="case-title">
              <h1>Active Lens AI</h1>
              <p>
                Redesigning an AI meeting assistant from passive summaries to
                real-time intelligence.
              </p>
            </div>
            <p>
              Active Lens is a desktop AI meeting assistant. It records and
              transcribes calls, writes notes and suggests follow-up actions.
              In early 2026 I worked on it as a Product Designer at the agency
              Qream. I redesigned the existing app and designed AI features
              that help during the call, not only after it. The founder and a
              Design Lead approved the design decisions.
            </p>
            <div className="case-metadata">
              <div className="metadata-row">
                <div>
                  <span>Role</span>
                  <p>Product Designer</p>
                </div>
                <div>
                  <span>Duration</span>
                  <p>~1 month of design, early 2026</p>
                </div>
              </div>
              <div className="metadata-row">
                <div>
                  <span>Live</span>
                  <a
                    href="https://www.activelens.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
              <div className="metadata-row">
                <div>
                  <span>Scope</span>
                  <p>
                    Product redesign, UX architecture, AI features, Interaction
                    design, Design system
                  </p>
                </div>
                <div>
                  <span>Team</span>
                  <p>
                    Founder (Product Owner), Design Lead, Developer, Brand
                    Designer, Motion Designer
                  </p>
                </div>
              </div>
            </div>
          </div>
          <CaseStudyImage
            src={activeLensImages.overview}
            alt="Active Lens desktop application interface"
          />
        </section>

        <section className="case-section" id="what-i-did">
          <SectionHeading title="What I did">
            <p>
              I proposed design solutions. The founder approved them or asked
              for changes, and the Design Lead approved them too.
            </p>
            <ul>
              <li>Audited the desktop app and its main flows</li>
              <li>
                Rebuilt the navigation and made screen behavior consistent
              </li>
              <li>
                Designed AI features for live calls: participant recognition,
                detection of companies, events and dates, action suggestions
                and a voice assistant
              </li>
              <li>Created a design system</li>
              <li>
                Checked with the developer that the designs could be built
                before handoff
              </li>
            </ul>
          </SectionHeading>
          <div className="info-grid">
            <InfoCard title="~1 month" body="Of design work, early 2026" />
            <InfoCard title="2-3" body="Core flows redesigned" />
            <InfoCard title="4" body="AI features for live calls" />
            <InfoCard title="1" body="Design system" />
          </div>
        </section>

        <section className="case-section" id="process">
          <SectionHeading title="From understanding the existing product to shipping the redesign">
            <p>
              I started by understanding how the product worked today, then
              moved from identifying friction to restructuring the experience,
              exploring new AI capabilities, and refining the solution with the
              team.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={activeLensImages.process}
            alt="Active Lens product design process"
          />
        </section>

        <section className="case-section" id="discovery-audit">
          <SectionHeading title="Discovery & Audit">
            <p>
              The app had no clear design direction. I started with
              conversations with the founder, an audit of the desktop app and
              a review of its main flows. The biggest problems were navigation
              and how screens behaved.
            </p>
          </SectionHeading>
          <div className="info-grid info-grid-tall">
            <InfoCard
              title="Confusing navigation"
              body="Some parts of the product were difficult to discover or accessible only through indirect actions."
            />
            <InfoCard
              title="Inconsistent behavior"
              body="Popups and full-window experiences were mixed without a predictable pattern."
            />
            <InfoCard
              title="Unclear hierarchy"
              body="Naming, structure, and transitions made orientation harder than necessary."
            />
            <InfoCard
              title="Unnecessary friction"
              body="Key actions depended on other screens or required avoidable steps."
            />
          </div>
          <CaseStudyImage
            src={activeLensImages.audit}
            alt="Active Lens desktop product audit interface"
          />
        </section>

        <section className="case-section" id="competitive-research">
          <SectionHeading title="Competitive Research">
            <p>
              I reviewed competing AI meeting tools to understand how they
              approached live transcription, meeting intelligence, AI
              assistance, and post-call workflows.
            </p>
            <p>
              The research helped identify established patterns, gaps in the
              live-meeting experience, and opportunities for Active Lens to
              provide useful intelligence while the conversation was still
              happening.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={activeLensImages.competitive}
            alt="Active Lens competitive research"
          />
        </section>

        <section className="case-section" id="user-jobs">
          <SectionHeading title="User Jobs & Experience Map">
            <p>
              I mapped the product around three moments: before, during and
              after a meeting. For each one I wrote down the main job a user
              has. The map was based on the founder conversations, the audit
              and the competitor review. I did not talk to users directly.
            </p>
          </SectionHeading>
          <div className="info-stack">
            <InfoCard
              title="Before the meeting"
              body="Prepare quickly and access relevant participant or client context."
            />
            <InfoCard
              title="During the meeting"
              body="Stay focused while capturing information and getting useful assistance."
            />
            <InfoCard
              title="After the meeting"
              body="Review what happened and turn it into clear next actions."
            />
          </div>
          <CaseStudyImage
            src={activeLensImages.userJobs}
            alt="Active Lens experience map"
          />
        </section>

        <section className="case-section" id="design-principles">
          <SectionHeading title="Design Principles">
            <p>Principles that guided the redesign.</p>
          </SectionHeading>
          <div className="info-grid info-grid-tall">
            <InfoCard
              title="Make navigation predictable"
              body="Users should always understand where they are and how to reach key areas."
            />
            <InfoCard
              title="Keep AI contextual"
              body="Surface information when it becomes relevant instead of making users search for it."
            />
            <InfoCard
              title="Reduce distraction during calls"
              body="AI should support the conversation, not compete with it."
            />
            <InfoCard
              title="Keep users in control"
              body="AI can suggest actions, but the user confirms, edits or rejects each one."
            />
          </div>
        </section>

        <section className="case-section" id="key-decisions">
          <SectionHeading title="Key Product Decisions">
            <p>
              The redesign focused on fixing the core UX first, then using that
              stronger foundation to introduce new real-time AI capabilities.
            </p>
          </SectionHeading>
          <div className="decision-block">
            <h3>Rebuilding the navigation</h3>
            <p>
              I rebuilt the navigation around a clearer hierarchy, removed
              hidden paths, and standardized how users moved between screens.
              Key destinations became directly accessible, screen behavior
              became more predictable, and dependencies between different parts
              of the product were reduced.
            </p>
            <CaseStudyImage
              src={activeLensImages.navigation}
              alt="Active Lens redesigned navigation"
            />
          </div>
          <div className="decision-block">
            <h3>Bringing AI into the live call</h3>
            <p>
              Active Lens was already useful after meetings. The next step was
              to make it useful while the conversation was still happening. I
              designed four features for live calls. All of them were
              released.
            </p>
            <ul>
              <li>Voice assistant (paid plan only)</li>
              <li>Participant recognition using CRM and web context</li>
              <li>Entity detection for companies, events, and dates</li>
              <li>Real-time action suggestions</li>
            </ul>
            <CaseStudyImage
              src={activeLensImages.liveAi}
              alt="Active Lens live-call AI experience"
            />
          </div>
          <div className="decision-block">
            <h3>AI suggests, the user decides</h3>
            <p>
              During a call the AI listens for intent. For example, when
              someone says "send the contract by Friday", it suggests an
              action: update the CRM, create a task or plan a follow-up.
            </p>
            <p>
              The product rule was clear: the user stays in control, and
              nothing runs automatically. My job was to design how that
              control works. During the call, a person does not want to be
              distracted, so the call widget only shows a small indicator.
              After the call, the main window shows the full list of
              suggested actions. The user can confirm, edit or reject each
              one.
            </p>
            <CaseStudyImage
              src={activeLensImages.actions}
              alt="Active Lens contextual actions"
            />
          </div>
        </section>

        <section className="case-section" id="design-system">
          <SectionHeading title="Design System">
            <p>
              Alongside the redesign, I created a new design system to bring
              consistency to the existing product and provide a scalable
              foundation for new AI functionality.
            </p>
            <ul>
              <li>Reusable components</li>
              <li>Consistent interaction patterns</li>
              <li>Clear states and behaviors</li>
              <li>Light and dark interfaces</li>
              <li>Shared visual rules across the product</li>
            </ul>
            <p>
              This gave design and development a common system for evolving the
              product without introducing new inconsistencies.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={activeLensImages.designSystem}
            alt="Active Lens design system"
          />
        </section>

        <section className="case-section" id="validation">
          <SectionHeading title="Reviews & Handoff">
            <p>
              I reviewed the main flows and design decisions with the founder
              and the Design Lead during the project. Their feedback changed
              product logic and interaction details. I did not test the
              designs with users.
            </p>
            <p>
              Before handoff I checked with the developer that the
              interactions could be built. The redesign and all four AI
              features were released to production.
            </p>
          </SectionHeading>
        </section>

        <section className="case-section" id="final-experience">
          <SectionHeading title="Final Experience & Outcome">
            <div>
              <p>
                The final product connected the experience across three key
                moments:
              </p>
              <ul>
                <li>Before - prepare and access relevant context</li>
                <li>
                  During - capture the conversation and get real-time AI
                  assistance
                </li>
                <li>
                  After - turn the meeting into notes, decisions, and actions
                </li>
              </ul>
            </div>
          </SectionHeading>
          <div className="info-grid info-grid-outcomes">
            <InfoCard
              title="Clearer structure"
              body="More predictable navigation and screen behavior"
            />
            <InfoCard
              title="Simpler workflows"
              body="Core product flows restructured and streamlined"
            />
            <InfoCard
              title="Design system"
              body="Shared components and rules for current and new features"
            />
            <InfoCard
              title="Shipped product"
              body="Redesign and all four AI features released to production"
            />
          </div>
          <ImageSlider
            images={activeLensImages.final}
            alt="Final Active Lens product experience"
          />
        </section>
      </main>

      <CaseStudyFooter />
    </div>
  );
}
