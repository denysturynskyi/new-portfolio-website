import { TypeText } from '../../v5-type';
import type { Metadata } from 'next';
import { CaseCards, CaseFlow, CaseHero, CaseImage, CaseImageCards, CaseList, CaseNav, CaseText, CASE_LINKS } from '../../v5-case';
import { CaseSidebar } from '../../v5-home';
import { NoteSection, V5Shell } from '../../v5-shell';

// V5 case page. Same layout as Active Lens; text and images unchanged from the previous RetireUS page.
export const metadata: Metadata = {
  title: 'RetireUS — Denys Turynskyi',
};

const img = (name: string) => `/assets/retireus-${name}.png`;

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'what-i-did', label: 'What I did' },
  { id: 'product-discovery', label: 'Product Discovery' },
  { id: 'audience-user-jobs', label: 'Audience & User Jobs' },
  { id: 'experience-architecture', label: 'Experience Architecture' },
  { id: 'flows-wireframes', label: 'From Flows to Wireframes' },
  { id: 'key-product-decisions', label: 'Key Product Decisions' },
  { id: 'design-system', label: 'Design System' },
  { id: 'expanding-product', label: 'Expanding the Product' },
  { id: 'validation-iteration', label: 'Validation & Iteration' },
  { id: 'final-experience', label: 'Final Experience & Outcome' },
];

const LIVE = 'https://retire.us/';

function Images({ names, alt }: { names: string[]; alt: string }) {
  return (
    <div className="v5-case-images">
      {names.map((n, i) => (
        <CaseImage key={n} src={img(n)} alt={`${alt}, screen ${i + 1}`} />
      ))}
    </div>
  );
}

function Decision({ lead, children, image }: { lead: string; children: React.ReactNode; image: React.ReactNode }) {
  return (
    <div className="v5-case-decision">
      <CaseText>
        <p className="v5-case-lead">{lead}</p>
        {children}
      </CaseText>
      {image}
    </div>
  );
}

export default function RetireUsCase() {
  return (
    <V5Shell current="case" path="/work/retireus">
      <CaseHero
        title="RetireUS"
        subtitle="Retirement planning platform"
        liveUrl={LIVE}
        work="retireus"
        nav={<CaseNav cases={CASE_LINKS} current="retireus" />}
      />

      <div className="v5-case-wrap" id="case-content">
        <CaseSidebar items={sections} />
        <div className="v5-case">
          <section id="overview" className="v5-case-section v5-case-section-intro">
            <div className="v5-case-intro">
              <div>
                <h2 className="v5-case-h1"><TypeText text="Overview" /></h2>
                <p>
                  RetireUS is a retirement planning platform that helps people understand their financial situation,
                  identify risks, and build a personalized path toward retirement.
                </p>
              </div>
              <p>
                I worked on the product from scratch for four years as the only dedicated Product Designer, evolving it
                from early concepts and wireframes into a shipped web and mobile product.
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
                    <dt>Timeline</dt>
                    <dd>4 years</dd>
                  </div>
                </div>
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Scope</dt>
                    <dd>Product discovery, UX architecture, wireframes, web app, mobile app, design system, website</dd>
                  </div>
                  <div>
                    <dt>Team</dt>
                    <dd>Founder, Product Manager, Developer, Brand Designer, Design Lead</dd>
                  </div>
                </div>
              </dl>
            </div>
          </section>

          <section id="what-i-did" className="v5-case-section">
            <CaseText title="What I did">
              <p>
                I owned the product design end-to-end, from defining the initial experience to continuously evolving the
                product as new features and requirements emerged.
              </p>
              <CaseList
                items={[
                  'Worked directly with the founder on product direction',
                  'Researched the market and competing retirement products',
                  'Defined key journeys, flows, and product architecture',
                  'Created wireframes and designed the complete web application',
                  'Built the design system and adapted the experience for mobile',
                  'Designed new functionality, improved existing flows, and created the public website',
                ]}
              />
            </CaseText>
            <CaseCards
              items={[
                ['4 years', 'Product evolution'],
                ['1 Product Designer', 'End-to-end ownership'],
              ]}
            />
          </section>

          <section id="product-discovery" className="v5-case-section">
            <CaseText title="Product Discovery">
              <p>
                Because RetireUS was built from scratch, the first step was understanding how a complex retirement service
                should translate into a digital product.
              </p>
              <p>
                I combined regular conversations with the founder with market, competitor, and retirement-planning
                research to define the initial structure and core experience.
              </p>
            </CaseText>
            <CaseFlow
              steps={[
                ['Founder conversations'],
                ['Market research'],
                ['Competitive research'],
                ['Product requirements'],
                ['Core user experience'],
              ]}
            />
          </section>

          <section id="audience-user-jobs" className="v5-case-section">
            <CaseText title="Audience & User Jobs">
              <p>
                There were no formal user interviews, so I used hypothesis-based audience segments informed by market
                research, product requirements, and ongoing conversations with the founder.
              </p>
              <p>The experience centered around three main jobs.</p>
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['Job 1: Understand where I stand', 'Evaluate the current financial situation.'],
                ['Job 2: Understand what needs attention', 'Identify risks, gaps, and priorities.'],
                ['Job 3: Know what to do next', 'Turn insights into a clear retirement plan.'],
              ]}
            />
          </section>

          <section id="experience-architecture" className="v5-case-section">
            <CaseText title="Experience Architecture">
              <p>
                I structured the product around a progression from understanding the user&apos;s current situation to
                managing their retirement plan over time.
              </p>
            </CaseText>
            <div className="v5-case-images">
              <CaseFlow
                steps={[
                  ['Assess', 'Complete the retirement assessment'],
                  ['Identify', 'Understand risks and financial gaps'],
                  ['Plan', 'Build a personalized retirement path'],
                  ['Implement', 'Work through recommendations and financial tasks'],
                  ['Manage', 'Track progress, accounts, documents, and support'],
                ]}
              />
              <CaseImage src={img('architecture-2')} alt="RetireUS retirement planning journey" />
            </div>
          </section>

          <section id="flows-wireframes" className="v5-case-section">
            <CaseText title="From Flows to Wireframes">
              <p>
                Once the main experience was defined, I mapped the core flows and translated them into wireframes before
                moving into visual design.
              </p>
              <p>
                The focus was on breaking complex financial processes into smaller, understandable steps and creating
                clear transitions between assessment, results, plans, and ongoing management.
              </p>
            </CaseText>
            <Images names={['wireframes-1', 'wireframes-2', 'wireframes-3']} alt="RetireUS product flows and wireframes" />
          </section>

          <section id="key-product-decisions" className="v5-case-section">
            <CaseText title="Key Product Decisions">
              <p>
                The main challenge was making complex financial planning understandable without removing the information
                users needed to make important decisions.
              </p>
            </CaseText>
            <div className="v5-case-decisions">
              <Decision
                lead="Turning assessment into a guided experience"
                image={<CaseImage src={img('decision-assessment')} alt="RetireUS guided financial assessment" />}
              >
                <p>
                  I broke a long financial assessment into smaller steps with clear progress and focused questions, making
                  a complex process feel more manageable.
                </p>
              </Decision>
              <Decision
                lead="Turning financial complexity into clear risks"
                image={<CaseImage src={img('decision-risks')} alt="RetireUS financial risk results" />}
              >
                <p>
                  Instead of showing users raw financial data, RetireUS translates assessment results into clear red flags
                  and explains why each issue matters.
                </p>
              </Decision>
              <Decision
                lead="Connecting insight with action"
                image={
                  <Images
                    names={['decision-action-1', 'decision-action-2', 'decision-action-3']}
                    alt="RetireUS personalized retirement actions"
                  />
                }
              >
                <p>
                  The experience connects identified risks with personalized plans, professional support, and clear next
                  steps rather than leaving users with a diagnosis alone.
                </p>
              </Decision>
              <Decision
                lead="Building for an ongoing relationship"
                image={
                  <Images
                    names={['decision-ongoing-1', 'decision-ongoing-2', 'decision-ongoing-3']}
                    alt="RetireUS ongoing retirement management"
                  />
                }
              >
                <p>
                  Retirement planning continues after onboarding, so the product brings progress, accounts, documents,
                  tasks, and professional support into one ongoing experience.
                </p>
              </Decision>
            </div>
          </section>

          <section id="design-system" className="v5-case-section">
            <CaseText title="Design System">
              <p>
                As the product grew, I created a design system from scratch to keep the experience consistent and make
                new functionality easier to design and implement.
              </p>
              <p>
                It covered reusable components, forms, states, navigation, financial data patterns, and responsive
                behavior across the product.
              </p>
            </CaseText>
            <CaseImage src={img('design-system')} alt="RetireUS design system" />
          </section>

          <section id="expanding-product" className="v5-case-section">
            <CaseText title="Expanding the Product">
              <p>Over four years, RetireUS continued evolving beyond the original web application.</p>
              <p>
                I adapted the experience for mobile, designed the public website, added new product functionality, and
                regularly reworked existing flows as the business and product requirements changed.
              </p>
            </CaseText>
            <CaseImageCards
              items={[
                { title: 'Web App', text: 'Desktop product experience', src: img('web-app'), alt: 'RetireUS web app' },
                { title: 'Mobile', text: 'Responsive / mobile product experience', src: img('mobile'), alt: 'RetireUS mobile' },
                { title: 'Website', text: 'Public RetireUS website', src: img('website'), alt: 'RetireUS website' },
              ]}
            />
          </section>

          <section id="validation-iteration" className="v5-case-section">
            <CaseText title="Validation & Iteration">
              <p>
                The product evolved through continuous collaboration with the founder, Product Manager, development team,
                and internal design leadership.
              </p>
              <p>
                Feedback and technical discussions helped refine product logic, interactions, and new functionality
                throughout the four-year development of the product.
              </p>
            </CaseText>
          </section>

          <section id="final-experience" className="v5-case-section">
            <CaseText title="Final Experience & Outcome">
              <p>RetireUS grew from an early concept into a shipped platform supporting the full retirement-planning journey:</p>
              <p>Understand → Identify → Plan → Act → Manage</p>
              <p>
                Over four years, I helped shape both the initial product and its continued evolution across web, mobile,
                the design system, and the public website.
              </p>
            </CaseText>
            <Images names={['final-1', 'final-2', 'final-3']} alt="Final RetireUS product experience" />
            <CaseCards
              items={[
                ['Shipped Product', 'Built from zero to production'],
                ['4 Years', 'Continuous product evolution'],
                ['Design System', 'Created from scratch'],
                ['Web + Mobile', 'Expanded across multiple platforms'],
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
          'Four years with one product, from the first wireframes to the public website. It grew up, and I grew up a bit with it.',
          'Favourite bit: the red flags. Turning a wall of numbers into “here is what needs attention” felt like switching the lights on.',
        ]}
      />
    </V5Shell>
  );
}
