const primaryColors = ["#F97316", "#FB923C", "#FDBA74", "#FED7AA", "#FFEEE5"];
const neutralColors = ["#0F172A", "#334155", "#64748B", "#CBD5E1", "#E2E8F0", "#F1F5F9", "#FAFAFC", "#FFFFFF"];
const spacing = [4, 8, 12, 16, 24, 32, 40, 48, 64];
const typeRows = [
  ["Display 1", "Playfair Display", "48 / 56", "Bold", "Page titles"],
  ["Display 2", "Playfair Display", "36 / 44", "Bold", "Section titles"],
  ["Heading 1", "Inter", "28 / 36", "Semi Bold", "Card titles"],
  ["Heading 2", "Inter", "22 / 30", "Semi Bold", "Sub section"],
  ["Heading 3", "Inter", "18 / 26", "Medium", "Small titles"],
  ["Body Large", "Inter", "16 / 24", "Regular", "Body copy"],
  ["Body", "Inter", "14 / 20", "Regular", "Supporting text"],
  ["Small", "Inter", "12 / 16", "Regular", "Captions, meta"],
];

function Label({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><strong>{children}</strong></div>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`sample-card ${className}`}>{children}</div>;
}

function Logo() {
  return <div className="logo"><span className="logo-mark">▼</span><span>Vertex</span></div>;
}

export default function Home() {
  return <main className="board">
    <section className="intro panel">
      <div className="intro-copy"><Logo /><h1>Design System</h1><p>A unified design language for Vertex learning platform. Clean, modern and focused on clarity, consistency and intuitive learning experiences.</p><small>VERSION 1.0&nbsp;&nbsp; · &nbsp;&nbsp;MAY 2025</small></div>
      <div className="color-panel"><Label number="01">COLORS</Label><h3>Primary</h3><div className="swatches">{primaryColors.map((color, i) => <div className="swatch-wrap" key={color}><div className="swatch" style={{ backgroundColor: color }} /><span>Primary {500 - i * 100}</span><small>{color}</small></div>)}</div><h3>Neutral</h3><div className="swatches">{neutralColors.map((color, i) => <div className="swatch-wrap" key={color}><div className="swatch" style={{ backgroundColor: color }} /><span>{i === 7 ? "White" : `Neutral ${900 - i * 100}`}</span><small>{color}</small></div>)}</div></div>
    </section>

    <div className="two-col"><section className="panel typography"><Label number="02">TYPOGRAPHY</Label><div className="font-sample"><b>Ag</b><div><strong>Playfair Display</strong><span>Elegant <i>•</i> Readable <i>•</i> Timeless</span></div></div><div className="font-sample inter"><b>Ag</b><div><strong>Inter</strong><span>Clean <i>•</i> Modern <i>•</i> Highly legible</span></div></div></section>
      <section className="panel scale"><Label number="03">TYPE SCALE</Label><div className="type-table"><div className="table-head"><span>Style</span><span>Font</span><span>Size / Line Height</span><span>Weight</span><span>Use</span></div>{typeRows.map(row => <div className="table-row" key={row[0]}>{row.map((cell, i) => <span className={i === 0 ? "row-title" : ""} key={cell}>{cell}</span>)}</div>)}</div></section></div>

    <div className="two-col spacing-row"><section className="panel spacing"><Label number="04">SPACING SYSTEM</Label><p>Base unit: 4px</p><div className="spacing-items">{spacing.map(value => <div key={value}><i style={{ height: `${value / 1.5}px` }} /><b>{value}</b><span>({value / 16}rem)</span></div>)}</div></section>
      <section className="panel radius"><Label number="05">RADIUS &amp; SHADOWS</Label><p>Radius</p><div className="radius-items">{[["4px", "xs"], ["8px", "sm"], ["12px", "md"], ["16px", "lg"], ["24px", "xl"], ["Full", "circle"]].map(([value, name], i) => <div key={name}><i className={`radius-${i}`} /><span>{value}</span><small>({name})</small></div>)}</div><p>Shadows</p><div className="shadow-items"><Card><b>Sm</b><small>0 1px 2px 0<br/>rgba(15, 23, 42, .06)</small></Card><Card><b>Md</b><small>0 4px 12px -2px<br/>rgba(15, 23, 42, .08)</small></Card><Card><b>Lg</b><small>0 12px 24px -4px<br/>rgba(15, 23, 42, .10)</small></Card><Card><b>Xl</b><small>0 20px 40px -8px<br/>rgba(15, 23, 42, .12)</small></Card></div></section></div>

    <div className="three-col"><section className="panel icons"><Label number="06">ICONS</Label><p>Outline Style</p><div className="icon-row">♧　⌕　⊙　▣　▱　▥　◷　♙　›</div><p>Filled Style</p><div className="icon-row filled">♟　●　⦿　▣　▰　▥　◕　♟　›</div><p>Icon Specs</p><ul><li>24x24px size</li><li>2px stroke width (outline)</li><li>Rounded line caps</li><li>Consistent optical balance</li></ul></section>
      <section className="panel buttons"><Label number="07">BUTTONS</Label><div className="button-grid"><span /><span>Primary</span><span>Secondary</span><span>Tertiary</span><span>Text</span><span>Default</span><button>Get Started</button><button className="secondary">Explore Courses</button><button className="tertiary">View Lesson ↗</button><button className="text-button">Watch Video ◉</button><span>Hover</span><button>Get Started</button><button className="secondary">Explore Courses</button><button className="tertiary">View Lesson ↗</button><button className="text-button">Watch Video ◉</button><span>Disabled</span><button disabled>Get Started</button><button className="secondary" disabled>Explore Courses</button><button className="tertiary" disabled>View Lesson ↗</button><button className="text-button" disabled>Watch Video ◉</button></div><p>Button Specs</p><ul><li>Height: 44px (default)</li><li>Padding: 0 16px (lg), 0 12px (md)</li><li>Radius: 12px</li><li>Font: Inter Medium (14–16px)</li></ul></section>
      <section className="panel inputs"><Label number="08">INPUTS</Label><label>Search / Text Input</label><div className="input">⌕ <span>Search anything...</span><b>⌘ K</b></div><label>Select</label><div className="input select">Most Relevant <b>⌄</b></div><label>Field Specs</label><ul><li>Height: 44px</li><li>Radius: 12px</li><li>Border: 1px solid #E2E8F0</li><li>Padding: 0 16px</li><li>Focus: Border color #FB923C</li></ul></section></div>

    <div className="three-col compact"><section className="panel badges"><Label number="09">BADGES / TAGS</Label><div className="badge-grid"><span>Video</span><span>Lesson</span><span>Popular</span><b>VIDEO</b><b className="purple">LESSON</b><b>POPULAR</b></div></section><section className="panel status"><Label number="10">STATUS / INDICATORS</Label><div className="status-row"><span>◯ In Progress</span><span className="green">⊙ Completed</span><span className="orange">⦿ Now Playing</span><span>♙ Locked</span></div></section><section className="panel progress"><Label number="11">PROGRESS BAR</Label><div className="progress-row"><i /><span><b>35%</b> complete</span></div></section></div>

    <section className="panel cards"><Label number="12">CARDS</Label><div className="card-grid"><div><label>Course Card</label><Card><div className="course-mark">N</div><div><strong>Next.js for Production</strong><p>Build scalable, high-performance web applications with Next.js.</p></div><footer>▥ Intermediate　 ◷ 18h 24m　 □ 12 modules</footer></Card></div><div><label>Lesson Card (Video)</label><Card><b className="tag">VIDEO</b><strong>Data Fetching in Server Components</strong><p>Learn how to fetch data on the server using async/await and Next.js best practices.</p><footer>Lesson 5.1　·　12:45 <em>◉ Watch from 12:45</em></footer></Card></div><div><label>Lesson Card (Lesson)</label><Card><b className="tag purple">LESSON</b><strong>Data Fetching &amp; Caching</strong><p>Explore different data fetching methods in Next.js and how to cache and revalidate data for optimal performance.</p><footer>Module 5 <em>View lesson　↗</em></footer></Card></div><div><label>Resource Card</label><Card><strong>▤　Caching and Revalidation Guide</strong><p>Deep dive into Next.js caching strategies.</p><footer>PDF　·　1.2 MB <em>↗</em></footer></Card></div></div></section>

    <section className="panel navigation"><Label number="13">NAVIGATION</Label><div className="nav-row"><Logo /><a>Courses</a><a>My Learning</a><div className="breadcrumbs">All Courses　›　 Next.js for Production　›　 Data Fetching &amp; Caching</div><div className="pagination">‹　 <b>1</b>　2　3　…　8　›</div></div></section>
    <section className="panel principles"><Label number="14">PRINCIPLES</Label><div className="principle-grid"><div><i>◉</i><span><b>Clarity First</b>Every element should communicate clearly.</span></div><div><i>⊞</i><span><b>Consistency</b>Use components and patterns consistently across the platform.</span></div><div><i>◎</i><span><b>Focus &amp; Calm</b>Remove noise and help learners focus on what matters.</span></div><div><i>♙</i><span><b>Accessible</b>Design with accessibility and inclusivity in mind.</span></div></div></section>
  </main>;
}
