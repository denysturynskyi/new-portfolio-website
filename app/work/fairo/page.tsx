import {
  CaseStudyImage,
  ImageSlider,
  SidebarNavigation,
} from '../active-lens/case-study-client';
import {
  CaseStudyFooter,
  CaseStudyHeader,
  InfoCard,
  SectionHeading,
} from '../case-study-layout';

const fairoSections = [
  ['overview', 'Overview'],
  ['what-i-did', 'What I did'],
  ['starting-point', 'Starting Point'],
  ['product-research', 'Product Research'],
  ['product-scope', 'Product Scope'],
  ['navigation', 'Navigation'],
  ['onboarding', 'Onboarding'],
  ['invoicing', 'Invoicing'],
  ['bookkeeping', 'Bookkeeping'],
  ['tax-reporting', 'Tax Reporting'],
  ['edge-cases', 'Edge Cases'],
  ['design-system', 'Design System'],
  ['results', 'Results'],
] as const;

const fairoImages = {
  overview: '/assets/fairo-overview.png',
  startingPoint: [
    '/assets/fairo-starting-1.png',
    '/assets/fairo-starting-2.png',
    '/assets/fairo-starting-3.png',
  ],
  productResearch: [
    '/assets/fairo-research-1.png',
    '/assets/fairo-research-2.png',
    '/assets/fairo-research-3.png',
  ],
  onboarding: [
    '/assets/fairo-onboarding-1.png',
    '/assets/fairo-onboarding-2.png',
  ],
  invoicing: [
    '/assets/fairo-invoicing-1.png',
    '/assets/fairo-invoicing-2.png',
    '/assets/fairo-invoicing-3.png',
  ],
  bookkeeping: [
    '/assets/fairo-bookkeeping-1.png',
    '/assets/fairo-bookkeeping-2.png',
    '/assets/fairo-bookkeeping-3.png',
  ],
  taxReporting: [
    '/assets/fairo-tax-1.png',
    '/assets/fairo-tax-2.png',
    '/assets/fairo-tax-3.png',
  ],
  edgeCases: '/assets/fairo-edge-cases.png',
  designSystem: '/assets/fairo-design-system.png',
};

export default function FairoCaseStudy() {
  return (
    <div className="case-page fairo-case-page">
      <CaseStudyHeader />

      <div className="case-sidebar-positioner">
        <SidebarNavigation sections={fairoSections} />
      </div>

      <main className="case-sections">
        <section className="case-section case-overview" id="overview">
          <div className="case-intro">
            <div className="case-title">
              <h1>Fairo</h1>
              <p>
                A mobile app for freelancers in Ukraine to send invoices, keep
                books and file tax reports.
              </p>
            </div>
            <p>
              Fairo was a mobile app for freelancers and sole proprietors. It
              was owned by Raiffeisen Bank International and built by Creative
              Dock. I worked on it in 2020 as a Product Designer at the agency
              Qream, together with a Design Lead. When I joined, the product
              was only a set of mockups. Over about six months I created the
              design system and designed onboarding, invoicing, bookkeeping and
              tax reporting.
            </p>
            <div className="case-metadata">
              <div className="metadata-row">
                <div>
                  <span>Role</span>
                  <p>Product Designer</p>
                </div>
                <div>
                  <span>Duration</span>
                  <p>~6 months, 2020</p>
                </div>
              </div>
              <div className="metadata-row">
                <div>
                  <span>Scope</span>
                  <p>
                    Product design, UX/UI, Design system
                  </p>
                </div>
                <div>
                  <span>Collaboration</span>
                  <p>Design Lead, Product Owner, Product Managers, Developers</p>
                </div>
              </div>
            </div>
          </div>
          <CaseStudyImage
            src={fairoImages.overview}
            alt="Fairo financial platform overview"
          />
        </section>

        <section className="case-section" id="what-i-did">
          <SectionHeading title="What I did">
            <p>
              I worked on one product area at a time. Each area had its own
              Product Manager, and a Product Owner was responsible for the
              whole product. The Design Lead made the final design decisions.
            </p>
            <ul>
              <li>Created the design system and a new visual style</li>
              <li>
                Moved the existing mockups into the new style and designed new
                screens with it
              </li>
              <li>
                Designed onboarding, profile, settings, bank account
                connection and invoicing for the first version
              </li>
              <li>
                Then designed bookkeeping and tax reporting, and updated the
                navigation each time
              </li>
              <li>Designed empty, error and loading states</li>
              <li>Had regular calls with the Product Manager of each area</li>
            </ul>
          </SectionHeading>
          <div className="info-grid fairo-three-column-grid fairo-metric-grid">
            <InfoCard title="4" body="Core product areas" />
            <InfoCard title="~6 months" body="In 2020" />
            <InfoCard title="1" body="Design system" />
          </div>
        </section>

        <section className="case-section" id="starting-point">
          <SectionHeading title="Starting Point">
            <p>
              When I joined, Fairo was only mockups. There were a few
              separate screens in an old UI, and some existed only as
              wireframes. The screens did not follow one structure or one
              design language.
            </p>
            <p>
              So the work was closer to building the product from the start
              than to a redesign. We set up the foundations while designing
              the features for the first release.
            </p>
          </SectionHeading>
          <ImageSlider
            images={fairoImages.startingPoint}
            alt="Early Fairo product experience"
          />
        </section>

        <section className="case-section" id="product-research">
          <SectionHeading title="Product Research">
            <p>
              Research was based on three things: an audit of the existing
              mockups, a review of competing financial and accounting apps, and
              feedback from stakeholders.
            </p>
            <p>
              The audit showed where navigation, patterns and visual hierarchy
              were inconsistent. The competitor review showed how similar
              products handle invoicing and bookkeeping.
            </p>
            <p>
              We did not run user interviews or usability tests during my
              time on the project.
            </p>
          </SectionHeading>
          <div className="info-grid fairo-three-column-grid fairo-research-grid">
            <InfoCard
              title="Audit"
              body="Navigation, flows, hierarchy and consistency of the existing mockups."
            />
            <InfoCard
              title="Competitors"
              body="How similar apps structure invoicing, bookkeeping and tax tasks."
            />
            <InfoCard
              title="Stakeholders"
              body="Feedback from stakeholders during the work."
            />
          </div>
          <ImageSlider
            images={fairoImages.productResearch}
            alt="Fairo product and competitor research"
          />
        </section>

        <section className="case-section" id="product-scope">
          <SectionHeading title="Product Scope">
            <p>
              Fairo brought several business tasks into one app. Each area had
              its own flows and requirements, but they had to work as one
              product.
            </p>
          </SectionHeading>
          <div className="info-grid fairo-scope-grid">
            <InfoCard
              title="01 Onboarding"
              body="Registration, ID and business verification, e-signature and contract."
            />
            <InfoCard
              title="02 Invoicing"
              body="Creating, sending and managing invoices for local and international clients."
            />
            <InfoCard
              title="03 Bookkeeping"
              body="Managing transactions, financial records and connections with invoices."
            />
            <InfoCard
              title="04 Tax Reporting"
              body="Understanding obligations, preparing reports, paying taxes and tracking statuses."
            />
          </div>
        </section>

        <section className="case-section" id="navigation">
          <SectionHeading title="Navigation that grew with the product">
            <p>
              The product was released in parts, so the navigation had to
              change as new areas were added. We changed it twice.
            </p>
          </SectionHeading>
          <div className="info-grid fairo-three-column-grid fairo-research-grid">
            <InfoCard
              title="1. Invoicing only"
              body="Home, Get paid, My Profile. Invoicing was the only feature, so Get paid was the main action."
            />
            <InfoCard
              title="2. + Bookkeeping"
              body="Invoices, Bookkeeping, Settings. We moved to a structure by function: Home became Invoices and the profile moved into Settings. We dropped the separate Get paid button."
            />
            <InfoCard
              title="3. + Reporting"
              body="Invoices, Bookkeeping, Reporting, Settings. The new area fit into the same structure without changes."
            />
          </div>
        </section>

        <section className="case-section" id="onboarding">
          <SectionHeading title="Onboarding">
            <p>
              Onboarding had to collect and verify much more information than
              in a typical consumer app.
            </p>
            <p>
              The flow covered registration, identity and business
              verification, an AML step, an electronic signature and a
              contract. I split this long process into short steps and showed
              users where they were, including when extra checks or processing
              were needed.
            </p>
            <p>
              Registration → ID verification → Business data → AML → E-Signature
              → Contract
            </p>
          </SectionHeading>
          <ImageSlider
            images={fairoImages.onboarding}
            alt="Fairo onboarding experience"
          />
        </section>

        <section className="case-section" id="invoicing">
          <SectionHeading title="Invoicing">
            <p>
              Creating an invoice had to stay simple, but real cases added a
              lot of detail.
            </p>
            <p>
              The experience had to support new and existing clients,
              international recipients, multiple items, currencies and
              languages, editable payment details, invoice statuses, sharing,
              and supporting documents such as Acts of Completion.
            </p>
            <p>
              I kept the common path short and put the extra options where
              users could find them when needed.
            </p>
          </SectionHeading>
          <ImageSlider
            images={fairoImages.invoicing}
            alt="Fairo invoicing experience"
          />
        </section>

        <section className="case-section" id="bookkeeping">
          <SectionHeading title="Bookkeeping">
            <p>
              Bookkeeping needed to work for users with different levels of
              automation. Some records could come from connected financial
              sources, while others had to be added or corrected manually.
            </p>
            <p>
              I worked on transaction lists, manual entries, transaction
              details, invoice connections, taxable and non-taxable states, and
              the supporting flows around managing financial records.
            </p>
            <p>
              The goal was to connect bookkeeping with what users already did
              in Fairo, such as invoices, so it did not feel like a separate
              accounting tool.
            </p>
          </SectionHeading>
          <ImageSlider
            images={fairoImages.bookkeeping}
            alt="Fairo bookkeeping experience"
          />
        </section>

        <section className="case-section" id="tax-reporting">
          <SectionHeading title="Tax Reporting">
            <p>
              Tax reporting combined calculations, reporting periods, deadlines,
              payments, submissions, and statuses that depended on external
              systems.
            </p>
            <p>
              The flow took users from an upcoming deadline, through checking
              their data and submitting a report, to tracking its status.
            </p>
            <p>
              I designed flows for tax reports and ESV (the Ukrainian social
              contribution): upcoming and past events, summaries, payments,
              deadlines and submission states.
            </p>
          </SectionHeading>
          <ImageSlider
            images={fairoImages.taxReporting}
            alt="Fairo tax reporting experience"
          />
        </section>

        <section className="case-section" id="edge-cases">
          <SectionHeading title="Edge Cases">
            <p>
              A large part of the work was outside the main flows.
            </p>
            <p>
              The product had to account for invalid data, failed verification,
              processing delays, overdue reports, rejected submissions, missing
              information, empty states, and recovery scenarios.
            </p>
            <p>
              I designed these states together with the main flows, so users
              knew what to do when something went wrong.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={fairoImages.edgeCases}
            alt="Fairo product edge cases and states"
          />
        </section>

        <section className="case-section" id="design-system">
          <SectionHeading title="Design System">
            <p>
              The mockups had no shared UI foundation, so I built the design
              system while designing the features.
            </p>
            <p>
              It covered typography, colors, navigation, buttons, inputs,
              financial records and other common components, and it supported
              localization. It kept the growing number of screens and states
              consistent. Other designers on the team kept using the system
              later.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={fairoImages.designSystem}
            alt="Fairo design system"
          />
        </section>

        <section className="case-section" id="results">
          <SectionHeading title="Results">
            <p>
              These are results of the product, not of my work alone. They
              come from public sources, which do not give the exact period.
            </p>
          </SectionHeading>
          <div className="info-grid fairo-three-column-grid fairo-metric-grid">
            <InfoCard title="158K" body="Logins in Ukraine" />
            <InfoCard title="51K" body="Logins in Romania" />
            <InfoCard title="3,500" body="Tax reports submitted in Ukraine" />
          </div>
          <div className="case-body">
            <p>
              Source:{' '}
              <a
                href="https://www.creativedock.com/case-study/fairo"
                target="_blank"
                rel="noreferrer"
              >
                Creative Dock case study
              </a>
              . In September 2021,{' '}
              <a
                href="https://business-review.eu/tech/it/fairo-the-mobile-banking-app-designed-for-romanian-freelancers-and-their-business-needs-223080"
                target="_blank"
                rel="noreferrer"
              >
                Business Review
              </a>{' '}
              reported more than 30,000 registered users in Ukraine.
            </p>
          </div>
        </section>
      </main>

      <CaseStudyFooter />
    </div>
  );
}
