import { TypeText } from '../../v5-type';
import type { Metadata } from 'next';
import { CaseCards, CaseHero, CaseImage, CaseList, CaseNav, CaseText, CASE_LINKS } from '../../v5-case';
import { CaseSidebar } from '../../v5-home';
import { NoteSection, V5Shell } from '../../v5-shell';

// V5 case page. Same layout as Active Lens; text and images unchanged from the previous CryptoBiz page.
export const metadata: Metadata = {
  title: 'CryptoBiz — Denys Turynskyi',
};

const img = (name: string) => `/assets/cryptobiz-${name}.png`;

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'what-i-did', label: 'What I did' },
  { id: 'starting-point', label: 'Starting Point' },
  { id: 'product-research', label: 'Product Research' },
  { id: 'product-scope', label: 'Product Scope' },
  { id: 'key-decisions', label: 'Key Decisions' },
  { id: 'web-app', label: 'Web App' },
  { id: 'mobile-app', label: 'Mobile App' },
  { id: 'chrome-extension', label: 'Chrome Extension' },
  { id: 'ui-kit', label: 'UI Kit' },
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

export default function CryptobizCase() {
  return (
    <V5Shell current="work" path="/work/cryptobiz">
      <CaseHero
        title="CryptoBiz"
        subtitle="Crypto news app"
        image={img('overview')}
        nav={<CaseNav cases={CASE_LINKS} current="cryptobiz" />}
      />

      <div className="v5-case-wrap" id="case-content">
        <CaseSidebar items={sections} />
        <div className="v5-case">
          <section id="overview" className="v5-case-section v5-case-section-intro">
            <div className="v5-case-intro">
              <div>
                <h2 className="v5-case-h1"><TypeText text="Overview" /></h2>
                <p>
                  Designing a crypto news app for web and mobile - from a few early wireframes to a full product and UI
                  kit.
                </p>
              </div>
              <p>
                CryptoBiz is a crypto news app. It brings news from many sources, market trends and coin prices into one
                feed, for both newcomers and experienced traders. I joined through the design agency Qream when the
                product had only a few key wireframes. Over about three months, I designed the web app, the mobile app, a
                Chrome extension and the UI kit.
              </p>
              <dl className="v5-case-meta">
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Role</dt>
                    <dd>Product Designer (agency Qream)</dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>~3 months, 2022</dd>
                  </div>
                </div>
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Scope</dt>
                    <dd>Web app, mobile app, Chrome extension, UI kit, competitor research</dd>
                  </div>
                  <div>
                    <dt>Collaboration</dt>
                    <dd>Design Lead, Product Owner, Product Manager, Developer</dd>
                  </div>
                </div>
              </dl>
            </div>
          </section>

          <section id="what-i-did" className="v5-case-section">
            <CaseText title="What I did">
              <p>
                I was the only designer on the product. A Design Lead at the agency reviewed my work, and I worked with
                the Product Owner, the Product Manager and a developer.
              </p>
              <CaseList
                items={[
                  'Turned a few early wireframes into a complete product',
                  'Designed the web app: news feed, coin pages, portfolio, alerts and saved items',
                  'Adapted the product for mobile',
                  'Designed a Chrome extension',
                  'Built the UI kit',
                  'Ran competitor research and a stakeholder interview',
                ]}
              />
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['~3 months', 'Design timeline'],
                ['3', 'Platforms: web, mobile, extension'],
                ['1', 'UI kit'],
              ]}
            />
          </section>

          <section id="starting-point" className="v5-case-section">
            <CaseText title="Starting Point">
              <p>
                When I joined, the product had only a few key wireframes. There was no visual style and no full product
                structure.
              </p>
              <p>
                Crypto news is dense. One screen can hold headlines, sources, coin prices and charts at the same time.
                The main challenge was to make all of this easy to scan.
              </p>
              <p>My task was to turn the wireframes into a complete product for web and mobile.</p>
            </CaseText>
            <CaseImage src={img('starting')} alt="Early CryptoBiz wireframes" />
          </section>

          <section id="product-research" className="v5-case-section">
            <CaseText title="Product Research">
              <p>
                Before designing, I reviewed the existing wireframes, studied competing crypto news and market apps, and
                interviewed the Product Owner.
              </p>
              <p>
                The interview helped me understand the business goals and the main features. The competitor analysis
                showed common patterns for news feeds, coin data and price tracking.
              </p>
              <p>Key areas I focused on:</p>
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['Wireframe audit', 'What was already planned, and what was missing or unclear.'],
                ['Competitor patterns', 'How similar products show news, prices and coin data.'],
                ['Product goals', 'What the Product Owner needed from the first version.'],
              ]}
            />
          </section>

          <section id="product-scope" className="v5-case-section">
            <CaseText title="Product Scope">
              <p>
                CryptoBiz combined several tasks in one product. Each area had its own screens, but they needed to work
                as one system.
              </p>
            </CaseText>
            <CaseCards
              items={[
                ['01 News feed', 'Real-time crypto news from many sources, personalised by coins.'],
                ['02 Coins & Portfolio', 'Coin pages, prices and a personal portfolio.'],
                ['03 Alerts & Saved items', 'Price alerts, bookmarks and saved articles.'],
                ['04 Mobile & Extension', 'A mobile app and a Chrome extension for quick access.'],
              ]}
            />
          </section>

          <section id="key-decisions" className="v5-case-section">
            <CaseText title="Key Decisions">
              <p>
                The app is full of financial data, so my main goal was to make it easy to read without hiding useful
                features.
              </p>
              <p>
                I added an editable Highlights sidebar, so users can choose the sources they see first. A running ticker
                under the header shows current coin prices without taking space from the news.
              </p>
              <p>
                Navigation stays short and simple, so new features can be added without overloading the interface.
              </p>
            </CaseText>
            <Images names={['decisions-1', 'decisions-2', 'decisions-3']} alt="CryptoBiz Highlights sidebar and source settings" />
          </section>

          <section id="web-app" className="v5-case-section">
            <CaseText title="Web App">
              <p>The web app is the main version of the product.</p>
              <p>
                I designed the news feed, article view, coin pages, portfolio, alerts, saved items, filters and the get
                started flow.
              </p>
              <p>All screens share one layout and one set of components, so the product feels the same on every page.</p>
            </CaseText>
            <Images names={['web-1', 'web-2', 'web-3', 'web-4']} alt="CryptoBiz web app" />
          </section>

          <section id="mobile-app" className="v5-case-section">
            <CaseText title="Mobile App">
              <p>The mobile app had to show the same content on a much smaller screen.</p>
              <p>
                I adapted the web patterns for mobile: the sidebar, filters, price ticker and coin data. Some patterns
                changed to work better with touch.
              </p>
              <p>I also designed a second, updated version of the mobile app.</p>
            </CaseText>
            <Images names={['mobile-1', 'mobile-2']} alt="CryptoBiz mobile app" />
          </section>

          <section id="chrome-extension" className="v5-case-section">
            <CaseText title="Chrome Extension">
              <p>The Chrome extension gives quick access to news and prices without opening the full app.</p>
              <p>I designed the extension screens and its log-in flow, using the same UI kit as the web and mobile apps.</p>
            </CaseText>
            <CaseImage src={img('extension')} alt="CryptoBiz Chrome extension screens" />
          </section>

          <section id="ui-kit" className="v5-case-section">
            <CaseText title="UI Kit">
              <p>The product started without a visual style, so I built the UI kit alongside the screens.</p>
              <p>It was shared by the web app, the mobile app and the extension, so all three use the same components.</p>
            </CaseText>
            <CaseImage src={img('ui-kit')} alt="CryptoBiz UI kit" />
          </section>

          <section id="results" className="v5-case-section">
            <CaseText title="Results">
              <p>I finished my part after about three months and handed over the designs to the team.</p>
              <p>
                There are no design metrics for this project. The number below is public product data from the
                app&apos;s Google Play page, not a result of my work alone.
              </p>
            </CaseText>
            <CaseCards columns={3} items={[['1,000+', 'Downloads on Google Play (product data)']]} />
            <CaseText>
              <p>
                Source:{' '}
                <a
                  href="https://play.google.com/store/apps/details?id=com.cryptobiz_rn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Play
                </a>
                .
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
          'Three months, a few wireframes, and a market that never sleeps. Prices moved faster than my mockups.',
          'Favourite bit: the running price ticker. Fitting live coin prices into one thin line above the news felt like packing a suitcase very neatly.',
        ]}
      />
    </V5Shell>
  );
}
