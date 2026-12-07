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

const genFeedSections = [
  ['overview', 'Overview'],
  ['what-i-did', 'What I did'],
  ['research', 'Research'],
  ['creator-flows', 'Creator Flows'],
  ['design-v2', 'Web Redesign'],
  ['key-decision', 'Key Decision'],
  ['experiment', 'Experiment'],
  ['design-system', 'Design System'],
  ['partner-integration', 'Partner Integration'],
  ['mobile-app', 'Mobile App V1'],
  ['current-status', 'Current Status'],
] as const;

const genFeedImages = {
  overview: '/assets/genfeed-overview.png',
  userResearch: '/assets/genfeed-user-research.png',
  userFlows: '/assets/genfeed-user-flows.png',
  architecture: '/assets/genfeed-architecture.png',
  homepage: [
    '/assets/genfeed-homepage-1.png',
    '/assets/genfeed-homepage-2.png',
    '/assets/genfeed-homepage-3.png',
  ],
  profile: [
    '/assets/genfeed-profile-1.png',
    '/assets/genfeed-profile-2.png',
    '/assets/genfeed-profile-3.png',
  ],
  designV2: [
    '/assets/genfeed-design-v2-1.png',
    '/assets/genfeed-design-v2-2.png',
    '/assets/genfeed-design-v2-3.png',
  ],
};

function DetailCard({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <article className="info-card genfeed-detail-card">
      <p>{eyebrow}</p>
      <p>{title}</p>
      <p>{body}</p>
    </article>
  );
}

export default function GenFeedCaseStudy() {
  return (
    <div className="case-page genfeed-case-page">
      <CaseStudyHeader />

      <div className="case-sidebar-positioner">
        <SidebarNavigation sections={genFeedSections} />
      </div>

      <main className="case-sections">
        <section className="case-section case-overview" id="overview">
          <div className="case-intro">
            <div className="case-title">
              <h1>genFEED</h1>
              <p>
                A platform where AI video creators publish their work, build a
                profile and get discovered.
              </p>
            </div>
            <p>
              genFEED is an early-stage startup. I joined in June 2026 for a
              four-week design trial, and the contract continued after it. I
              am the only Product Designer and work directly with the founder,
              about five hours a week. I started with discovery and a redesign
              of the web product. Later I worked on the design system, a
              partner integration, and the first version of the iOS and
              Android app.
            </p>
            <div className="case-metadata">
              <div className="metadata-row">
                <div>
                  <span>Role</span>
                  <p>Product Designer (only designer)</p>
                </div>
                <div>
                  <span>Duration</span>
                  <p>June 2026 – now, contract</p>
                </div>
              </div>
              <div className="metadata-row">
                <div>
                  <span>Scope</span>
                  <p>
                    Discovery, User research, Web redesign, Design system,
                    Mobile app
                  </p>
                </div>
                <div>
                  <span>Collaboration</span>
                  <p>Founder, Developer, Growth</p>
                </div>
              </div>
              <div className="metadata-row">
                <div>
                  <span>Live</span>
                  <a
                    href="https://genfeed.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
          <CaseStudyImage
            src={genFeedImages.overview}
            alt="genFEED creator platform on desktop and mobile"
          />
        </section>

        <section className="case-section" id="what-i-did">
          <SectionHeading title="What I did">
            <p>
              The founder has many ideas, and they change often. A large part
              of my work is turning them into one prioritized list of tasks
              and keeping the scope small enough to ship.
            </p>
            <ul>
              <li>
                Discovery: business model, target users, market and
                competitors, product analytics, UX audit
              </li>
              <li>Interviewed 3 AI video creators</li>
              <li>
                Mapped what creators do on the platform: create, curate, share
                and grow
              </li>
              <li>
                Redesigned the web product: 44 screens, including the
                structure, homepage, creator profile, sharing, states and
                mobile layouts
              </li>
              <li>Built design system V3.2 and brand guidelines</li>
              <li>Designed the &quot;Share on genFEED&quot; partner flow</li>
              <li>
                Defined and designed the first version of the iOS and Android
                app, then adapted the new screens for desktop
              </li>
            </ul>
          </SectionHeading>
          <div className="info-grid genfeed-three-column-grid">
            <InfoCard title="44" body="Web screens redesigned" />
            <InfoCard title="3" body="Creator interviews" />
            <InfoCard title="5" body="Sections in app V1" />
          </div>
        </section>

        <section className="case-section" id="research">
          <SectionHeading title="Research">
            <p>
              Before designing, I looked at who genFEED is for and how it
              makes money. I defined the target users, reviewed the market and
              competitors, looked at product analytics and audited the
              existing UX.
            </p>
            <p>
              Then I interviewed 3 AI video creators to check these early
              assumptions. Three interviews is a small sample, so I used them
              to guide the direction, not to prove it.
            </p>
          </SectionHeading>
          <div className="info-grid genfeed-detail-grid">
            <DetailCard
              eyebrow="What we heard"
              title="A home for their work"
              body="Creators wanted one place for their AI videos, not another feed."
            />
            <DetailCard
              eyebrow="What we heard"
              title="Being found"
              body="On general platforms, AI work gets lost and reaches the wrong audience."
            />
            <DetailCard
              eyebrow="What we heard"
              title="Context matters"
              body="Tools, models and workflow are part of how AI creators present their work."
            />
            <DetailCard
              eyebrow="What we heard"
              title="Recognition"
              body="Followers, feedback, community and possible clients all mattered."
            />
          </div>
          <CaseStudyImage
            src={genFeedImages.userResearch}
            alt="genFEED value proposition canvas and interview notes"
          />
        </section>

        <section className="case-section" id="creator-flows">
          <SectionHeading title="Creator Flows">
            <p>
              Instead of fixing screens one by one, I mapped the main things a
              creator does: create, curate, share and grow. This showed how
              onboarding, uploading, the profile and sharing connect, and
              where the experience was too complex.
            </p>
          </SectionHeading>
          <CaseStudyImage
            src={genFeedImages.userFlows}
            alt="genFEED creator user flows"
          />
        </section>

        <section className="case-section" id="design-v2">
          <SectionHeading title="Web Redesign (Design V2)">
            <p>
              From June to September I redesigned the web product: 44 screens,
              with states, mobile layouts and versions for logged-in and
              logged-out users.
            </p>
          </SectionHeading>
          <div className="decision-block">
            <h3>Simpler structure</h3>
            <p>
              The product had many pages with overlapping paths. I reduced the
              number of pages so the product is built around a few main
              places: the homepage, the creator profile and the video page.
            </p>
            <CaseStudyImage
              src={genFeedImages.architecture}
              alt="Simplified genFEED product structure"
            />
          </div>
          <div className="decision-block">
            <h3>The profile as a portfolio</h3>
            <p>
              The profile became a portfolio a creator can share outside
              genFEED, not just an account page. When creators share it, new
              people can come to the platform.
            </p>
            <ImageSlider
              images={genFeedImages.profile}
              alt="genFEED creator profile"
            />
          </div>
          <ImageSlider
            images={genFeedImages.designV2}
            alt="genFEED Design V2 screens"
          />
        </section>

        <section className="case-section" id="key-decision">
          <SectionHeading title="Key Decision: the web homepage">
            <p>
              The homepage changed three times, and each change had a
              different reason.
            </p>
          </SectionHeading>
          <div className="info-grid genfeed-three-column-grid">
            <InfoCard
              title="1. Feed → landing"
              body="My proposal. New visitors who landed on a feed did not understand what the product was."
            />
            <InfoCard
              title="2. Back to the feed?"
              body="The founder wanted to bring the feed back. I worked his ideas into one prioritized list."
            />
            <InfoCard
              title="3. One full screen"
              body="Visual, headline, short text and an email sign-up form. The goal right now is fundraising, and investors liked a Coming Soon page with this look."
            />
          </div>
          <div className="decision-block">
            <p>
              In the mobile app, the home screen is still the feed. What I
              learned: the right homepage depends on who visits it most right
              now. Investors and new people need to understand the product and
              leave an email. Active users in the app need content.
            </p>
          </div>
          <ImageSlider
            images={genFeedImages.homepage}
            alt="genFEED homepage designs"
          />
        </section>

        <section className="case-section" id="experiment">
          <SectionHeading title="Experiment">
            <p>
              Since 31 August 2026 the redesign has been running as an A/B
              test against the old version. 33% of visitors see the redesign
              (new homepage, profile and structure together), and 67% see the
              old version.
            </p>
            <p>
              The first internal results showed positive signals in browsing
              and uploads in the first week. There is no clear winner, and
              there is not enough data on retention yet. Because of this, the
              redesign is being rolled out step by step.
            </p>
          </SectionHeading>
          <div className="info-grid genfeed-three-column-grid">
            <InfoCard title="33%" body="Of visitors see the redesign" />
            <InfoCard title="Since Aug 2026" body="Test is still running" />
            <InfoCard title="No winner yet" body="Results are early signals" />
          </div>
        </section>

        <section className="case-section" id="design-system">
          <SectionHeading title="Design System and Brand">
            <p>
              In November I built design system V3.2: a dark UI with an
              orange-red accent, and a component library with buttons, chips,
              inputs, navigation, notifications and toasts. I also wrote brand
              guidelines for the visual style, called &quot;Ember Glow&quot;.
            </p>
            <p>
              With the new system I redesigned the waitlist page. It is
              mobile-first, asks for the email first and the invite code
              after, and has shorter text.
            </p>
          </SectionHeading>
        </section>

        <section className="case-section" id="partner-integration">
          <SectionHeading title="Partner Integration: Share on genFEED">
            <p>
              genFEED partnered with CWC TV, so their users can send a video
              to genFEED. I designed this flow based on the partner&apos;s API.
            </p>
            <p>
              Button in CWC TV → sign up or log in → allow the transfer →
              confirm email → preview and confirm rights → moderation →
              published
            </p>
            <p>
              I also designed all error states: the transfer was interrupted,
              expired, already in use, linked to another account, or not
              supported. Each one has its own notification.
            </p>
          </SectionHeading>
        </section>

        <section className="case-section" id="mobile-app">
          <SectionHeading title="Mobile App V1">
            <p>
              At the end of November the founder decided to launch native iOS
              and Android apps: a beta for the first ~1,000 users at Christmas
              and a public launch in February 2027. My task was to define and
              design the first version before a fixed design freeze.
            </p>
          </SectionHeading>
          <div className="info-grid genfeed-detail-grid">
            <DetailCard
              eyebrow="Scope"
              title="5 sections"
              body="Home, Community, Upload, Grow and Profile, with a clear line between what goes into V1 and what waits for V2."
            />
            <DetailCard
              eyebrow="Grow"
              title="A dashboard for creator growth"
              body="Followers, impressions and earnings with charts, periods, milestones and next actions. It supports the loop: publish, share, grow, see progress, take the next step."
            />
            <DetailCard
              eyebrow="Notifications"
              title="Clear rules"
              body="Six formats, from a banner to a full-screen offer. For each event I set the format and where a tap leads, so users are not overloaded."
            />
            <DetailCard
              eyebrow="Community"
              title="Renamed from Creators"
              body="Not every user is a creator. Tabs: Featured, Following, Popular, New."
            />
          </div>
          <div className="decision-block">
            <p>
              Navigation uses a bottom bar with labels and a raised Upload
              button. I kept account deletion inside the app because Apple
              requires it, and I extended existing components instead of
              creating new ones.
            </p>
            <p>
              The app design was handed off before the design freeze on 27
              November, and development started on 30 November. In early
              December I adapted the new screens for desktop: Grow, Settings,
              pop-ups, notifications and Community.
            </p>
          </div>
        </section>

        <section className="case-section" id="current-status">
          <SectionHeading title="Current Status">
            <p>
              I still work on genFEED. The app is in development, and the web
              A/B test is still running with no clear winner. Next in the
              backlog for V2: milestone animations, a small game for empty,
              offline and 404 screens, Liked and Saved videos, and a Following
              list.
            </p>
          </SectionHeading>
        </section>
      </main>


      <CaseStudyFooter />
    </div>
  );
}
