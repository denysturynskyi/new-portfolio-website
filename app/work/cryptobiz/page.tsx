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

const cryptobizSections = [
  ['overview', 'Overview'],
  ['what-i-did', 'What I did'],
  ['starting-point', 'Starting Point'],
  ['product-research', 'Product Research'],
  ['product-scope', 'Product Scope'],
  ['key-decisions', 'Key Decisions'],
  ['web-app', 'Web App'],
  ['mobile-app', 'Mobile App'],
  ['chrome-extension', 'Chrome Extension'],
  ['ui-kit', 'UI Kit'],
  ['results', 'Results'],
] as const;

const cryptobizImages = {
  overview: '/assets/cryptobiz-overview.png',
  startingPoint: '/assets/cryptobiz-starting.png',
  keyDecisions: [
    '/assets/cryptobiz-decisions-1.png',
    '/assets/cryptobiz-decisions-2.png',
    '/assets/cryptobiz-decisions-3.png',
  ],
  webApp: [
    '/assets/cryptobiz-web-1.png',
    '/assets/cryptobiz-web-2.png',
    '/assets/cryptobiz-web-3.png',
    '/assets/cryptobiz-web-4.png',
  ],
  mobileApp: ['/assets/cryptobiz-mobile-1.png', '/assets/cryptobiz-mobile-2.png'],
  chromeExtension: '/assets/cryptobiz-extension.png',
  uiKit: '/assets/cryptobiz-ui-kit.png',
};

export default function CryptobizCaseStudy() {
  return (
    <div className="case-page cryptobiz-case-page">
      <CaseStudyHeader />

      <div className="case-sidebar-positioner">
        <SidebarNavigation sections={cryptobizSections} />
      </div>

      <main className="case-sections">
        <section className="case-section case-overview" id="overview">
          <div className="case-intro">
            <div className="case-title">
              <h1>CryptoBiz</h1>
              <p>
                Designing a crypto news app for web and mobile - from a few
                early wireframes to a full product and UI kit.
              </p>
            </div>
            <p>
              CryptoBiz is a crypto news app. It brings news from many sources,
              market trends and coin prices into one feed, for both newcomers
              and experienced traders. I joined through the design agency Qream
              when the product had only a few key wireframes. Over about three
              months, I designed the web app, the mobile app, a Chrome
              extension and the UI kit.
            </p>
            <div className="case-metadata">
              <div className="metadata-row">
                <div>
                  <span>Role</span>
                  <p>Product Designer (agency Qream)</p>
                </div>
                <div>
                  <span>Duration</span>
                  <p>~3 months, 2022</p>
                </div>
              </div>
              <div className="metadata-row">
                <div>
                  <span>Scope</span>
                  <p>
                    Web app, mobile app, Chrome extension, UI kit, competitor
                    research
                  </p>
                </div>
                <div>
                  <span>Collaboration</span>
                  <p>Design Lead, Product Owner, Product Manager, Developer</p>
                </div>
              </div>
            </div>
          </div>
          <CaseStudyImage
            src={cryptobizImages.overview}
            alt="CryptoBiz portfolio page on a tablet"
          />
        </section>

        <section className="case-section" id="what-i-did">
          <SectionHeading title="What I did">
            <p>
              I was the only designer on the product. A Design Lead at the
              agency reviewed my work, and I worked with the Product Owner, the
              Product Manager and a developer.
            </p>
            <ul>
              <li>Turned a few early wireframes into a complete product</li>
              <li>
                Designed the web app: news feed, coin pages, portfolio, alerts
                and saved items
              </li>
              <li>Adapted the product for mobile</li>
              <li>Designed a Chrome extension</li>
              <li>Built the UI kit</li>
              <li>Ran competitor research and a stakeholder interview</li>
            </ul>
          </SectionHeading>
          <div className="info-grid fairo-three-column-grid fairo-metric-grid">
            <InfoCard title="~3 months" body="Design timeline" />
            <InfoCard title="3" body="Platforms: web, mobile, extension" />
            <InfoCard title="1" body="UI kit" />
          </div>
        </section>

        <section className="case-section" id="starting-point">
          <SectionHeading title="Starting Point">
            <p>
              When I joined, the product had only a few key wireframes. There
              was no visual style and no full product structure.
            </p>
            <p>
              Crypto news is dense. One screen can hold headlines, sources,
              coin prices and charts at the same time. The main challenge was
              to make all of this easy to scan.
            </p>
            <p>
              My task was to turn the wireframes into a complete product for
              web and mobile.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={cryptobizImages.startingPoint}
            alt="Early CryptoBiz wireframes"
          />
        </section>

        <section className="case-section" id="product-research">
          <SectionHeading title="Product Research">
            <p>
              Before designing, I reviewed the existing wireframes, studied
              competing crypto news and market apps, and interviewed the
              Product Owner.
            </p>
            <p>
              The interview helped me understand the business goals and the
              main features. The competitor analysis showed common patterns for
              news feeds, coin data and price tracking.
            </p>
            <p>Key areas I focused on:</p>
          </SectionHeading>
          <div className="info-grid fairo-three-column-grid fairo-research-grid">
            <InfoCard
              title="Wireframe audit"
              body="What was already planned, and what was missing or unclear."
            />
            <InfoCard
              title="Competitor patterns"
              body="How similar products show news, prices and coin data."
            />
            <InfoCard
              title="Product goals"
              body="What the Product Owner needed from the first version."
            />
          </div>
        </section>

        <section className="case-section" id="product-scope">
          <SectionHeading title="Product Scope">
            <p>
              CryptoBiz combined several tasks in one product. Each area had
              its own screens, but they needed to work as one system.
            </p>
          </SectionHeading>
          <div className="info-grid fairo-scope-grid">
            <InfoCard
              title="01 News feed"
              body="Real-time crypto news from many sources, personalised by coins."
            />
            <InfoCard
              title="02 Coins & Portfolio"
              body="Coin pages, prices and a personal portfolio."
            />
            <InfoCard
              title="03 Alerts & Saved items"
              body="Price alerts, bookmarks and saved articles."
            />
            <InfoCard
              title="04 Mobile & Extension"
              body="A mobile app and a Chrome extension for quick access."
            />
          </div>
        </section>

        <section className="case-section" id="key-decisions">
          <SectionHeading title="Key Decisions">
            <p>
              The app is full of financial data, so my main goal was to make it
              easy to read without hiding useful features.
            </p>
            <p>
              I added an editable Highlights sidebar, so users can choose the
              sources they see first. A running ticker under the header shows
              current coin prices without taking space from the news.
            </p>
            <p>
              Navigation stays short and simple, so new features can be added
              without overloading the interface.
            </p>
          </SectionHeading>
          <ImageSlider
            images={cryptobizImages.keyDecisions}
            alt="CryptoBiz Highlights sidebar and source settings"
          />
        </section>

        <section className="case-section" id="web-app">
          <SectionHeading title="Web App">
            <p>The web app is the main version of the product.</p>
            <p>
              I designed the news feed, article view, coin pages, portfolio,
              alerts, saved items, filters and the get started flow.
            </p>
            <p>
              All screens share one layout and one set of components, so the
              product feels the same on every page.
            </p>
          </SectionHeading>
          <ImageSlider
            images={cryptobizImages.webApp}
            alt="CryptoBiz web app screens"
          />
        </section>

        <section className="case-section" id="mobile-app">
          <SectionHeading title="Mobile App">
            <p>
              The mobile app had to show the same content on a much smaller
              screen.
            </p>
            <p>
              I adapted the web patterns for mobile: the sidebar, filters,
              price ticker and coin data. Some patterns changed to work better
              with touch.
            </p>
            <p>I also designed a second, updated version of the mobile app.</p>
          </SectionHeading>
          <ImageSlider
            images={cryptobizImages.mobileApp}
            alt="CryptoBiz mobile app screens"
          />
        </section>

        <section className="case-section" id="chrome-extension">
          <SectionHeading title="Chrome Extension">
            <p>
              The Chrome extension gives quick access to news and prices
              without opening the full app.
            </p>
            <p>
              I designed the extension screens and its log-in flow, using the
              same UI kit as the web and mobile apps.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={cryptobizImages.chromeExtension}
            alt="CryptoBiz Chrome extension screens"
          />
        </section>

        <section className="case-section" id="ui-kit">
          <SectionHeading title="UI Kit">
            <p>
              The product started without a visual style, so I built the UI kit
              alongside the screens.
            </p>
            <p>
              It was shared by the web app, the mobile app and the extension,
              so all three use the same components.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={cryptobizImages.uiKit}
            alt="CryptoBiz UI kit"
          />
        </section>

        <section className="case-section" id="results">
          <SectionHeading title="Results">
            <p>
              I finished my part after about three months and handed over the
              designs to the team.
            </p>
            <p>
              There are no design metrics for this project. The number below
              is public product data from the app&apos;s Google Play page, not
              a result of my work alone.
            </p>
          </SectionHeading>
          <div className="info-grid fairo-three-column-grid fairo-metric-grid">
            <InfoCard
              title="1,000+"
              body="Downloads on Google Play (product data)"
            />
          </div>
          <div className="case-body">
            <p>
              Source:{' '}
              <a
                href="https://play.google.com/store/apps/details?id=com.cryptobiz_rn"
                target="_blank"
                rel="noreferrer"
              >
                Google Play
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      <CaseStudyFooter />
    </div>
  );
}
