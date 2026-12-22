import { TypeText } from '../../v5-type';
import type { Metadata } from 'next';
import { CaseCards, CaseHero, CaseImage, CaseList, CaseNav, CaseText, CASE_LINKS } from '../../v5-case';
import { CaseSidebar } from '../../v5-home';
import { NoteSection, V5Shell } from '../../v5-shell';

// V5 case page. Same layout as Active Lens; text and images unchanged from the previous genFEED page.
export const metadata: Metadata = {
  title: 'genFEED — Denys Turynskyi',
};

const img = (name: string) => `/assets/genfeed-${name}.png`;

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'what-i-did', label: 'What I did' },
  { id: 'research', label: 'Research' },
  { id: 'creator-flows', label: 'Creator Flows' },
  { id: 'design-v2', label: 'Web Redesign' },
  { id: 'key-decision', label: 'Key Decision' },
  { id: 'experiment', label: 'Experiment' },
  { id: 'design-system', label: 'Design System' },
  { id: 'partner-integration', label: 'Partner Integration' },
  { id: 'mobile-app', label: 'Mobile App V1' },
  { id: 'current-status', label: 'Current Status' },
];

const LIVE = 'https://genfeed.co/';

function Images({ names, alt }: { names: string[]; alt: string }) {
  return (
    <div className="v5-case-images">
      {names.map((n, i) => (
        <CaseImage key={n} src={img(n)} alt={`${alt}, screen ${i + 1}`} />
      ))}
    </div>
  );
}

export default function GenFeedCase() {
  return (
    <V5Shell current="work" path="/work/genfeed">
      <CaseHero
        title="genFEED"
        subtitle="Platform for AI video creators"
        liveUrl={LIVE}
        image={img('overview')}
        nav={<CaseNav cases={CASE_LINKS} current="genfeed" />}
      />

      <div className="v5-case-wrap" id="case-content">
        <CaseSidebar items={sections} />
        <div className="v5-case">
          <section id="overview" className="v5-case-section v5-case-section-intro">
            <div className="v5-case-intro">
              <div>
                <h2 className="v5-case-h1"><TypeText text="Overview" /></h2>
                <p>A platform where AI video creators publish their work, build a profile and get discovered.</p>
              </div>
              <p>
                genFEED is an early-stage startup. I joined in June 2026 for a four-week design trial, and the contract
                continued after it. I am the only Product Designer and work directly with the founder, about five hours a
                week. I started with discovery and a redesign of the web product. Later I worked on the design system, a
                partner integration, and the first version of the iOS and Android app.
              </p>
              <dl className="v5-case-meta">
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Role</dt>
                    <dd>Product Designer (only designer)</dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>June 2026 – now, contract</dd>
                  </div>
                </div>
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Scope</dt>
                    <dd>Discovery, User research, Web redesign, Design system, Mobile app</dd>
                  </div>
                  <div>
                    <dt>Collaboration</dt>
                    <dd>Founder, Developer, Growth</dd>
                  </div>
                </div>
                <div className="v5-case-meta-row">
                  <div>
                    <dt>Live</dt>
                    <dd>
                      <a href={LIVE} target="_blank" rel="noopener noreferrer">View Live</a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </section>

          <section id="what-i-did" className="v5-case-section">
            <CaseText title="What I did">
              <p>
                The founder has many ideas, and they change often. A large part of my work is turning them into one
                prioritized list of tasks and keeping the scope small enough to ship.
              </p>
              <CaseList
                items={[
                  'Discovery: business model, target users, market and competitors, product analytics, UX audit',
                  'Interviewed 3 AI video creators',
                  'Mapped what creators do on the platform: create, curate, share and grow',
                  'Redesigned the web product: 44 screens, including the structure, homepage, creator profile, sharing, states and mobile layouts',
                  'Built design system V3.2 and brand guidelines',
                  'Designed the "Share on genFEED" partner flow',
                  'Defined and designed the first version of the iOS and Android app, then adapted the new screens for desktop',
                ]}
              />
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['44', 'Web screens redesigned'],
                ['3', 'Creator interviews'],
                ['5', 'Sections in app V1'],
              ]}
            />
          </section>

          <section id="research" className="v5-case-section">
            <CaseText title="Research">
              <p>
                Before designing, I looked at who genFEED is for and how it makes money. I defined the target users,
                reviewed the market and competitors, looked at product analytics and audited the existing UX.
              </p>
              <p>
                Then I interviewed 3 AI video creators to check these early assumptions. Three interviews is a small
                sample, so I used them to guide the direction, not to prove it. What we heard:
              </p>
            </CaseText>
            <CaseCards
              items={[
                ['A home for their work', 'Creators wanted one place for their AI videos, not another feed.'],
                ['Being found', 'On general platforms, AI work gets lost and reaches the wrong audience.'],
                ['Context matters', 'Tools, models and workflow are part of how AI creators present their work.'],
                ['Recognition', 'Followers, feedback, community and possible clients all mattered.'],
              ]}
            />
            <CaseImage src={img('user-research')} alt="genFEED value proposition canvas and interview notes" />
          </section>

          <section id="creator-flows" className="v5-case-section">
            <CaseText title="Creator Flows">
              <p>
                Instead of fixing screens one by one, I mapped the main things a creator does: create, curate, share and
                grow. This showed how onboarding, uploading, the profile and sharing connect, and where the experience
                was too complex.
              </p>
            </CaseText>
            <CaseImage src={img('user-flows')} alt="genFEED creator user flows" />
          </section>

          <section id="design-v2" className="v5-case-section">
            <CaseText title="Web Redesign (Design V2)">
              <p>
                From June to September I redesigned the web product: 44 screens, with states, mobile layouts and versions
                for logged-in and logged-out users.
              </p>
            </CaseText>
            <div className="v5-case-decisions">
              <div className="v5-case-decision">
                <CaseText>
                  <p className="v5-case-lead">Simpler structure</p>
                  <p>
                    The product had many pages with overlapping paths. I reduced the number of pages so the product is
                    built around a few main places: the homepage, the creator profile and the video page.
                  </p>
                </CaseText>
                <CaseImage src={img('architecture')} alt="Simplified genFEED product structure" />
              </div>
              <div className="v5-case-decision">
                <CaseText>
                  <p className="v5-case-lead">The profile as a portfolio</p>
                  <p>
                    The profile became a portfolio a creator can share outside genFEED, not just an account page. When
                    creators share it, new people can come to the platform.
                  </p>
                </CaseText>
                <Images names={['profile-1', 'profile-2', 'profile-3']} alt="genFEED creator profile" />
              </div>
            </div>
            <Images names={['design-v2-1', 'design-v2-2', 'design-v2-3']} alt="genFEED Design V2" />
          </section>

          <section id="key-decision" className="v5-case-section">
            <CaseText title="Key Decision: the web homepage">
              <p>The homepage changed three times, and each change had a different reason.</p>
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['1. Feed → landing', 'My proposal. New visitors who landed on a feed did not understand what the product was.'],
                ['2. Back to the feed?', 'The founder wanted to bring the feed back. I worked his ideas into one prioritized list.'],
                [
                  '3. One full screen',
                  'Visual, headline, short text and an email sign-up form. The goal right now is fundraising, and investors liked a Coming Soon page with this look.',
                ],
              ]}
            />
            <CaseText>
              <p>
                In the mobile app, the home screen is still the feed. What I learned: the right homepage depends on who
                visits it most right now. Investors and new people need to understand the product and leave an email.
                Active users in the app need content.
              </p>
            </CaseText>
            <Images names={['homepage-1', 'homepage-2', 'homepage-3']} alt="genFEED homepage designs" />
          </section>

          <section id="experiment" className="v5-case-section">
            <CaseText title="Experiment">
              <p>
                Since 31 August 2026 the redesign has been running as an A/B test against the old version. 33% of
                visitors see the redesign (new homepage, profile and structure together), and 67% see the old version.
              </p>
              <p>
                The first internal results showed positive signals in browsing and uploads in the first week. There is no
                clear winner, and there is not enough data on retention yet. Because of this, the redesign is being
                rolled out step by step.
              </p>
            </CaseText>
            <CaseCards
              columns={3}
              items={[
                ['33%', 'Of visitors see the redesign'],
                ['Since Aug 2026', 'Test is still running'],
                ['No winner yet', 'Results are early signals'],
              ]}
            />
          </section>

          <section id="design-system" className="v5-case-section">
            <CaseText title="Design System and Brand">
              <p>
                In November I built design system V3.2: a dark UI with an orange-red accent, and a component library with
                buttons, chips, inputs, navigation, notifications and toasts. I also wrote brand guidelines for the visual
                style, called &quot;Ember Glow&quot;.
              </p>
              <p>
                With the new system I redesigned the waitlist page. It is mobile-first, asks for the email first and the
                invite code after, and has shorter text.
              </p>
            </CaseText>
          </section>

          <section id="partner-integration" className="v5-case-section">
            <CaseText title="Partner Integration: Share on genFEED">
              <p>
                genFEED partnered with CWC TV, so their users can send a video to genFEED. I designed this flow based on
                the partner&apos;s API.
              </p>
              <p>
                Button in CWC TV → sign up or log in → allow the transfer → confirm email → preview and confirm rights →
                moderation → published
              </p>
              <p>
                I also designed all error states: the transfer was interrupted, expired, already in use, linked to another
                account, or not supported. Each one has its own notification.
              </p>
            </CaseText>
          </section>

          <section id="mobile-app" className="v5-case-section">
            <CaseText title="Mobile App V1">
              <p>
                At the end of November the founder decided to launch native iOS and Android apps: a beta for the first
                ~1,000 users at Christmas and a public launch in February 2027. My task was to define and design the
                first version before a fixed design freeze.
              </p>
            </CaseText>
            <CaseCards
              items={[
                [
                  'Scope: 5 sections',
                  'Home, Community, Upload, Grow and Profile, with a clear line between what goes into V1 and what waits for V2.',
                ],
                [
                  'Grow: a dashboard for creator growth',
                  'Followers, impressions and earnings with charts, periods, milestones and next actions. It supports the loop: publish, share, grow, see progress, take the next step.',
                ],
                [
                  'Notifications: clear rules',
                  'Six formats, from a banner to a full-screen offer. For each event I set the format and where a tap leads, so users are not overloaded.',
                ],
                ['Community: renamed from Creators', 'Not every user is a creator. Tabs: Featured, Following, Popular, New.'],
              ]}
            />
            <CaseText>
              <p>
                Navigation uses a bottom bar with labels and a raised Upload button. I kept account deletion inside the
                app because Apple requires it, and I extended existing components instead of creating new ones.
              </p>
              <p>
                The app design was handed off before the design freeze on 27 November, and development started on 30
                November. In early December I adapted the new screens for desktop: Grow, Settings, pop-ups,
                notifications and Community.
              </p>
            </CaseText>
          </section>

          <section id="current-status" className="v5-case-section">
            <CaseText title="Current Status">
              <p>
                I still work on genFEED. The app is in development, and the web A/B test is still running with no clear
                winner. Next in the backlog for V2: milestone animations, a small game for empty, offline and 404
                screens, Liked and Saved videos, and a Following list.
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
          'It started as a four-week trial and I am still here. The homepage changed three times, and each version taught me something about who is knocking on the door.',
          'Favourite bit: the Grow dashboard. Giving creators a small chart that says “you are moving” felt like handing them a high five.',
        ]}
      />
    </V5Shell>
  );
}
