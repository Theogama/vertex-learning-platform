import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

const courses = [
  {
    mark: "N",
    className: "next-mark",
    title: "Next.js for Production",
    description: "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    modules: "12 modules",
  },
  {
    mark: "♟",
    className: "docker-mark",
    title: "Docker Essentials",
    description: "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    modules: "8 modules",
  },
  {
    mark: "TS",
    className: "typescript-mark",
    title: "TypeScript Deep Dive",
    description: "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    modules: "10 modules",
  },
];

function VertexMark() {
  return <span className="vertex-mark" aria-hidden="true">▼</span>;
}

function SearchIcon() {
  return <span className="search-icon" aria-hidden="true" />;
}

function CourseMeta({ children, icon }: { children: React.ReactNode; icon: string }) {
  return <span className="course-meta"><span aria-hidden="true">{icon}</span>{children}</span>;
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Vertex home"><VertexMark /> <span>Vertex</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#courses">Courses</a>
          <a href="#learning">My Learning</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Notifications"><span className="bell" aria-hidden="true">♧</span></button>
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="auth-button auth-button-secondary" type="button">Sign in</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="auth-button auth-button-primary" type="button">Sign up</button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-badge">INTELLIGENT LEARNING</div>
        <h1>Search your learning<br />in plain English.</h1>
        <p>Vertex understands what you want to learn and<br className="desktop-break" /> finds the exact lessons across all your courses.</p>
        <a className="primary-button" href="#courses">Explore Courses <span aria-hidden="true">→</span></a>
        <button className="search-field" type="button" aria-label="Search your learning">
          <SearchIcon /><span>Ask anything about your learning...</span><kbd>⌘ K</kbd>
        </button>
      </section>

      <section className="courses-section" id="courses">
        <div className="section-heading"><h2>All Courses</h2><a href="#courses">View all courses <span aria-hidden="true">→</span></a></div>
        <div className="course-grid">
          {courses.map((course) => (
            <article className="course-card" key={course.title}>
              <div className={`course-mark ${course.className}`}>{course.mark}</div>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-footer">
                <CourseMeta icon="▥">{course.level}</CourseMeta>
                <CourseMeta icon="◷">{course.duration}</CourseMeta>
                <CourseMeta icon="□">{course.modules}</CourseMeta>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="weekly-callout" id="learning" aria-label="New content announcement">
        <div className="callout-line" />
        <p><span aria-hidden="true">☆</span> New courses and lessons added every week.</p>
        <div className="callout-line" />
      </section>
      <div className="steps" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
    </main>
  );
}
