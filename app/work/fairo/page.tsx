import { TypeText } from '../../v5-type';
import type { Metadata } from 'next';
import { CaseCards, CaseHero, CaseImage, CaseList, CaseNav, CaseText, CASE_LINKS } from '../../v5-case';
import { CaseSidebar } from '../../v5-home';
import { NoteSection, V5Shell } from '../../v5-shell';

// V5 case page. Same layout as Active Lens; text and images unchanged from the previous Fairo page.
export const metadata: Metadata = {
  title: 'Fairo — Denys Turynskyi',
};

const img = (name: string) => `/assets/fairo-${name}.png`;

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'what-i-did', label: 'What I did' },
  { id: 'starting-point', label: 'Starting Point' },
  { id: 'product-research', label: 'Product Research' },
  { id: 'product-scope', label: 'Product Scope' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'invoicing', label: 'Invoicing' },
  { id: 'bookkeeping', label: 'Bookkeeping' },
  { id: 'tax-reporting', label: 'Tax Reporting' },
  { id: 'edge-cases', label: 'Edge Cases' },
  { id: 'design-system', label: 'Design System' },
  { id: 'results', label: 'Results' },
];

function Images({ names, alt }: { names: string[]; alt: string }) {
  return (
    <div className="v5-case-images">
      {names.map((n, i) => (
        <CaseImage key={n} src={img(n)} alt={`${alt}, screen ${i + 1}`} />
      ))}
    </div>
  );
}

export default function FairoCase() {
  return (
    <V5Shell current="work" path="/work/fairo">
      <CaseHero
        title="Fairo"
        subtitle="Finance app for freelancers"
        image={img('overview')}
        nav={<CaseNav cases={CASE_LINKS} current="fairo" />}
      />

      <div className="v5-case-wrap" id="case-content">
        <CaseSidebar items={sections} />
        <div className="v5-case">
          <section id="overview" className="v5-case-section v5-case-section-intro">
            <div className="v5-case-intro">
              <div>
                <h2 className="v5-case-h1"><TypeText text="Overview" /></h2>
                <p>A mobile app for freelancers in Ukraine to send invoices, keep books and file tax reports.</p>
              </div>
              <p>
                Fairo was a mobile app for freelancers and sole proprietors. It was owned by Raiffeisen Bank
                International and built by Creative Dock. I worked on it in 2020 as a Product Designer at the agency
                Qream, together with a Design Lead. When I joined, the product was only a set of mockups. Over about six
                months I created the design system and designed onboarding, invoicing, bookkeeping and tax reporting.
              </p>
              <dl className="v5-case-meta">
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Role</dt>
                    <dd>Product Designer</dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>~6 months, 2020</dd>
                  </div>
                </div>
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Scope</dt>
                    <dd>Product design, UX/UI, Design system</dd>
                  </div>
                  <div>
                    <dt>Collaboration</dt>
                    <dd>Design Lead, Product Owner, Product Managers, Developers</dd>
                  </div>
                </div>
              </dl>
            </div>
          </section>

          <section id="what-i-did" className="v5-case-section">
            <CaseText title="What I did">
              <p>
                I worked on one product area at a time. Each area had its own Product Manager, and a Product Owner was
                responsible for the whole product. The Design Lead made the final design decisions.
              </p>
              <CaseList
                items={[
                  'Created the design system and a new visual style',
                  'Moved the existing mockups into the new style and designed new screens with it',
                  'Designed onboarding, profile, settings, bank account connection and invoicing for the first version',
                  'Then designed bookkeeping and tax reporting, and updated the navigation each time',
                  'Designed empty, error and loading states',
                  'Had regular calls with the Product Manager of each area',
                ]}
              />
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['4', 'Core product areas'],
                ['~6 months', 'In 2020'],
                ['1', 'Design system'],
              ]}
            />
          </section>

          <section id="starting-point" className="v5-case-section">
            <CaseText title="Starting Point">
              <p>
                When I joined, Fairo was only mockups. There were a few separate screens in an old UI, and some existed
                only as wireframes. The screens did not follow one structure or one design language.
              </p>
              <p>
                So the work was closer to building the product from the start than to a redesign. We set up the
                foundations while designing the features for the first release.
              </p>
            </CaseText>
            <Images names={['starting-1', 'starting-2', 'starting-3']} alt="Early Fairo product experience" />
          </section>

          <section id="product-research" className="v5-case-section">
            <CaseText title="Product Research">
              <p>
                Research was based on three things: an audit of the existing mockups, a review of competing financial and
                accounting apps, and feedback from stakeholders.
              </p>
              <p>
                The audit showed where navigation, patterns and visual hierarchy were inconsistent. The competitor review
                showed how similar products handle invoicing and bookkeeping.
              </p>
              <p>We did not run user interviews or usability tests during my time on the project.</p>
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['Audit', 'Navigation, flows, hierarchy and consistency of the existing mockups.'],
                ['Competitors', 'How similar apps structure invoicing, bookkeeping and tax tasks.'],
                ['Stakeholders', 'Feedback from stakeholders during the work.'],
              ]}
            />
            <Images names={['research-1', 'research-2', 'research-3']} alt="Fairo product and competitor research" />
          </section>

          <section id="product-scope" className="v5-case-section">
            <CaseText title="Product Scope">
              <p>
                Fairo brought several business tasks into one app. Each area had its own flows and requirements, but
                they had to work as one product.
              </p>
            </CaseText>
            <CaseCards
              items={[
                ['01 Onboarding', 'Registration, ID and business verification, e-signature and contract.'],
                ['02 Invoicing', 'Creating, sending and managing invoices for local and international clients.'],
                ['03 Bookkeeping', 'Managing transactions, financial records and connections with invoices.'],
                ['04 Tax Reporting', 'Understanding obligations, preparing reports, paying taxes and tracking statuses.'],
              ]}
            />
          </section>

          <section id="navigation" className="v5-case-section">
            <CaseText title="Navigation that grew with the product">
              <p>
                The product was released in parts, so the navigation had to change as new areas were added. We changed
                it twice.
              </p>
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['1. Invoicing only', 'Home, Get paid, My Profile. Invoicing was the only feature, so Get paid was the main action.'],
                [
                  '2. + Bookkeeping',
                  'Invoices, Bookkeeping, Settings. We moved to a structure by function: Home became Invoices and the profile moved into Settings. We dropped the separate Get paid button.',
                ],
                ['3. + Reporting', 'Invoices, Bookkeeping, Reporting, Settings. The new area fit into the same structure without changes.'],
              ]}
            />
          </section>

          <section id="onboarding" className="v5-case-section">
            <CaseText title="Onboarding">
              <p>Onboarding had to collect and verify much more information than in a typical consumer app.</p>
              <p>
                The flow covered registration, identity and business verification, an AML step, an electronic signature
                and a contract. I split this long process into short steps and showed users where they were, including
                when extra checks or processing were needed.
              </p>
              <p>Registration → ID verification → Business data → AML → E-Signature → Contract</p>
            </CaseText>
            <Images names={['onboarding-1', 'onboarding-2']} alt="Fairo onboarding" />
          </section>

          <section id="invoicing" className="v5-case-section">
            <CaseText title="Invoicing">
              <p>Creating an invoice had to stay simple, but real cases added a lot of detail.</p>
              <p>
                The experience had to support new and existing clients, international recipients, multiple items,
                currencies and languages, editable payment details, invoice statuses, sharing, and supporting documents
                such as Acts of Completion.
              </p>
              <p>I kept the common path short and put the extra options where users could find them when needed.</p>
            </CaseText>
            <Images names={['invoicing-1', 'invoicing-2', 'invoicing-3']} alt="Fairo invoicing" />
          </section>

          <section id="bookkeeping" className="v5-case-section">
            <CaseText title="Bookkeeping">
              <p>
                Bookkeeping needed to work for users with different levels of automation. Some records could come from
                connected financial sources, while others had to be added or corrected manually.
              </p>
              <p>
                I worked on transaction lists, manual entries, transaction details, invoice connections, taxable and
                non-taxable states, and the supporting flows around managing financial records.
              </p>
              <p>
                The goal was to connect bookkeeping with what users already did in Fairo, such as invoices, so it did not
                feel like a separate accounting tool.
              </p>
            </CaseText>
            <Images names={['bookkeeping-1', 'bookkeeping-2', 'bookkeeping-3']} alt="Fairo bookkeeping" />
          </section>

          <section id="tax-reporting" className="v5-case-section">
            <CaseText title="Tax Reporting">
              <p>
                Tax reporting combined calculations, reporting periods, deadlines, payments, submissions, and statuses
                that depended on external systems.
              </p>
              <p>
                The flow took users from an upcoming deadline, through checking their data and submitting a report, to
                tracking its status.
              </p>
              <p>
                I designed flows for tax reports and ESV (the Ukrainian social contribution): upcoming and past events,
                summaries, payments, deadlines and submission states.
              </p>
            </CaseText>
            <Images names={['tax-1', 'tax-2', 'tax-3']} alt="Fairo tax reporting" />
          </section>

          <section id="edge-cases" className="v5-case-section">
            <CaseText title="Edge Cases">
              <p>A large part of the work was outside the main flows.</p>
              <p>
                The product had to account for invalid data, failed verification, processing delays, overdue reports,
                rejected submissions, missing information, empty states, and recovery scenarios.
              </p>
              <p>I designed these states together with the main flows, so users knew what to do when something went wrong.</p>
            </CaseText>
            <CaseImage src={img('edge-cases')} alt="Fairo edge cases and states" />
          </section>

          <section id="design-system" className="v5-case-section">
            <CaseText title="Design System">
              <p>The mockups had no shared UI foundation, so I built the design system while designing the features.</p>
              <p>
                It covered typography, colors, navigation, buttons, inputs, financial records and other common
                components, and it supported localization. It kept the growing number of screens and states consistent.
                Other designers on the team kept using the system later.
              </p>
            </CaseText>
            <CaseImage src={img('design-system')} alt="Fairo design system" />
          </section>

          <section id="results" className="v5-case-section">
            <CaseText title="Results">
              <p>
                These are results of the product, not of my work alone. They come from public sources, which do not give
                the exact period.
              </p>
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['158K', 'Logins in Ukraine'],
                ['51K', 'Logins in Romania'],
                ['3,500', 'Tax reports submitted in Ukraine'],
              ]}
            />
            <CaseText>
              <p>
                Source:{' '}
                <a href="https://www.creativedock.com/case-study/fairo" target="_blank" rel="noopener noreferrer">
                  Creative Dock case study
                </a>
                . In September 2021,{' '}
                <a
                  href="https://business-review.eu/tech/it/fairo-the-mobile-banking-app-designed-for-romanian-freelancers-and-their-business-needs-223080"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Business Review
                </a>{' '}
                reported more than 30,000 registered users in Ukraine.
              </p>
            </CaseText>
          </section>
        </div>
      </div>

      <NoteSection
        id="note"
        title="Enjoyed it, might say"
        subtitle="Short note"
        text={[
          'Six months, a stack of old mockups, and a bank’s list of rules. Every new area meant the navigation had to shuffle over and make room.',
          'Favourite bit: tax reports. Turning deadlines, payments and statuses into a few calm steps felt like tidying someone else’s messy desk.',
        ]}
      />
    </V5Shell>
  );
}
