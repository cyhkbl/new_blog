import Link from "next/link";

const profile = {
  name: "Yiheng Chen",
  role: "Undergraduate, Biomedical Engineering",
  affiliation: "Zhejiang University · 2025–",
  focus: "Biosignals × Foundation Models",
  gpa: "GPA 4.44 / 5.00",
  place: "Hangzhou, China",
  email: "chenyiheng@zju.edu.cn",
  links: [
    { label: "GitHub", href: "https://github.com/cyhkbl" },
    { label: "Email", href: "mailto:chenyiheng@zju.edu.cn" },
    { label: "文章", href: "/articles" },
  ],
};

const aboutParagraphs = [
  "I am an undergraduate in Biomedical Engineering at Zhejiang University. My work sits around physiological signals, medical AI and systems engineering, and I currently do research in magnetic resonance and brain science with Prof. Xiaoyin Xu's group.",
  "I am building toward foundation models for multi-channel biosignals, with an engineering bias toward reproducible data pipelines, baselines and deployable research tools.",
];

const education = [
  {
    date: "2025.09 – Present",
    school: "Zhejiang University",
    org: "Biomedical Engineering and Instrument Science",
    detail: "Biomedical Engineering, enrolled 2025. GPA 4.44 / 5.00.",
    logo: "/images/zju-logo.png",
    alt: "Zhejiang University emblem",
  },
  {
    date: "2022.09 – 2025.09",
    school: "Hangzhou No.2 High School",
    org: "Zhejiang Province",
    detail: "High school education before entering Zhejiang University.",
    logo: "/images/hz2-logo.png",
    alt: "Hangzhou No.2 High School emblem",
  },
];

const research = [
  {
    date: "2026.09 – Present",
    title: "Magnetic Resonance and Brain Science",
    org: "Prof. Xiaoyin Xu's group, Zhejiang University",
    detail:
      "Ongoing research in magnetic resonance imaging and brain science, extending my work on neural signals toward imaging-based brain research.",
  },
  {
    date: "2026.07",
    title: "Quantitative Biology Summer Program",
    org: "Peking University Center for Life Sciences",
    detail:
      "Lectures and lab courses on mathematical modeling of biological systems, dynamical analysis and high-throughput data processing; completed a cross-disciplinary group project using Python for biological data modeling and visualization.",
  },
  {
    date: "2026.06 – Present",
    title: "NeuroFM",
    org: "Independent Research Project",
    detail:
      "A self-supervised foundation model for EEG, ECG, EMG and fNIRS signals: masked-autoencoder pretraining with 1D patch embedding and Transformer encoders, then light fine-tuning for sleep staging, motor-imagery BCI decoding, seizure detection and arrhythmia classification.",
  },
  {
    date: "2025.12 – 2026.05",
    title: "Early Research Training in Computational Drug Design",
    org: "Prof. Tingjun Hou's group, Zhejiang University",
    detail:
      "Protein-ligand docking in Schrödinger Maestro (Glide SP/XP), including protein preparation, grid generation and binding-mode analysis; descriptor and graph-neural-network based virtual screening for lead optimization; reproduced literature on docking and drug-target interaction prediction.",
  },
];

const projects = [
  {
    title: "VitalPulse",
    subtitle: "Portable physiological signal monitoring",
    text: "ESP32 and MAX30102 heart-rate / SpO2 monitor with 100 Hz hardware-timer sampling, two-stage median-mean filtering, dynamic-threshold peak detection, Beer-Lambert SpO2 fitting, and three output modes (serial CSV, WiFi SSE dashboard, BLE GATT).",
    href: "https://github.com/cyhkbl/VitalPulse",
  },
  {
    title: "MIT-BIH ECG Signal Processing",
    subtitle: "ECG pipeline and arrhythmia analysis",
    text: "End-to-end ECG pipeline on the MIT-BIH arrhythmia database: Butterworth band-pass denoising, R-peak detection, heart-rate calculation, arrhythmia recognition, and quantitative evaluation against expert annotations.",
    href: "https://github.com/cyhkbl/ECG-signal-processing",
  },
  {
    title: "Meridian",
    subtitle: "A-share broker matching engine",
    text: "A production-style broker engine with FIFO price-time matching (O(log n) insert, 114K OPS), FIX 4.4 gateway, A-share rules (±10%/±20%/±5% limits, T+1, call auction, fees), Risk DSL compiler, TWAP/VWAP slicing and event-sourced audit trails.",
    href: "https://github.com/cyhkbl/Meridian",
  },
  {
    title: "RoverMind",
    subtitle: "ROS2 embodied-intelligence platform",
    text: "ROS2 Humble and Gazebo Ignition robot platform with differential-drive URDF, LiDAR avoidance, closed-loop odometry navigation, five action primitives, and Claude-API intent parsing that turns natural language into action sequences.",
    href: "https://github.com/cyhkbl/RoverMind",
  },
  {
    title: "MedDistill",
    subtitle: "Medical textbook distillation and RAG",
    text: "Condenses medical textbooks to about 30% of their core knowledge and builds a concept graph (prerequisite / contains / parallel / applied), with cross-textbook alignment and hybrid vector + BM25 retrieval with citation grounding.",
    href: "https://github.com/cyhkbl/MedDistill",
  },
  {
    title: "TechPolicyBoard",
    subtitle: "Technology-policy intelligence dashboard",
    text: "Interactive policy research dashboard covering technology scouting, policy tracking, industrial chains and market trends: SVG force graph, 2020–2026 policy timeline, lag analysis and agent-guided exploration.",
    href: "https://github.com/cyhkbl/TechPolicyBoard",
  },
  {
    title: "ZJU Mathematical Modeling",
    subtitle: "Zhejiang Super League grouping",
    text: "Grouping and format design for 64 teams: CP-SAT plus simulated annealing with no soft-constraint violations, stratified lottery validated by 10,000 Monte Carlo runs and a chi-square test, venue siting (129.2 km mean distance) and Bradley-Terry format comparison.",
    href: "https://github.com/cyhkbl/zju-mathmodel-2026",
  },
  {
    title: "Shell Market Protocol",
    subtitle: "P2P multi-agent service auction network",
    text: "Sealed reverse auctions, a global reputation ledger (win +1 / loss -2), append-only clearing ledger, dispute resolution and SSE market feeds, shipped as eight protocol services and thirteen daemons for AgentNetwork.",
    href: "https://github.com/cyhkbl/anet-content-intelligence",
  },
  {
    title: "Market / Announcement Data Pipeline",
    subtitle: "AkShare and Streamlit",
    text: "AkShare-based market data collection with quality checks, indicator computation and a Streamlit dashboard for browsing results.",
    href: "https://github.com/cyhkbl/MVP",
  },
];

const awards = [
  { date: "2026.10", title: "Zhejiang Provincial Government Scholarship", note: "Top 5% in the province" },
  {
    date: "2026.10",
    title: "FLTRP Cup · Understanding Contemporary China — Zhejiang Provincial English Contest, Gold Award",
    note: "Four-New track, first place",
  },
  { date: "2026.10", title: "Zhejiang University Second-Class Scholarship", note: "Top 8%" },
  { date: "2026.10", title: "Zheke Song Hackathon, Huawei Track — Third Prize", note: "Industry competition" },
  {
    date: "2026.06",
    title: "Zhejiang Provincial College Mathematics Competition (Engineering), Third Prize",
    note: "Provincial competition",
  },
  { date: "2026.06", title: "Zhejiang University Outstanding League Member", note: "University-level honor" },
  { date: "2026.06", title: "Qiushi College “Innovation Star”", note: "Research honor" },
  { date: "2026.06", title: "Qiushi College “Public Welfare Star”", note: "Volunteer-service honor" },
  { date: "2026.05", title: "ZJU AI Full-stack Hackathon, 6th Place", note: "AI engineering competition" },
  {
    date: "2025.11",
    title: "HPCWEEK Freshman Award",
    note: "The 1st Zhejiang University High Performance Computing Contest",
  },
  {
    date: "2024.04",
    title: "Zhejiang Provincial Chemistry Olympiad Preliminary, Third Prize",
    note: "High-school chemistry competition",
  },
  {
    date: "2023.11",
    title: "37th Chinese Chemistry Olympiad Preliminary, Third Prize",
    note: "High-school chemistry competition",
  },
];

const activities = [
  {
    title: "Student Work",
    items: [
      "Lantian College Party Member Quality Development Center",
      "Qizhen Interdisciplinary Innovation Lab, software team",
      "College of Biomedical Engineering and Instrument Science student union",
      "Student Financial Aid Service Center, Office of Student Affairs",
    ],
  },
  {
    title: "Service and Practice",
    items: [
      "90+ hours of volunteer service",
      "2026–2027 “Mission and Responsibility” social practice (2026.07)",
      "2025–2026 “Mission and Responsibility” social practice (2026.02)",
    ],
  },
  {
    title: "Campus Activities",
    items: [
      "Qiushi College research initiation camp (2026.01 – 2026.06)",
      "SQTP project on anxiety coping and psychological resilience via the CARE model (2025.09 – 2026.06)",
      "ZJU Hackathon, spring (2026.05)",
      "ZJU Hackathon, autumn (2026.10)",
    ],
  },
  {
    title: "Community Activities",
    items: [
      "FLUX NanKe Hackathon S2 (2026.05)",
      "China Cloud Valley embodied-AI camp / 2026 ROS Spring School (2026.04)",
      "SGLang: engineering practices for LLM inference (2025.12)",
      "Trae Friends Vibe Coding (2025.11)",
    ],
  },
];

const interests = [
  "Neural signal processing",
  "Brain-computer interfaces",
  "Physiological signal foundation models",
  "Self-supervised pretraining",
  "Deep learning for multi-channel biosignals",
  "Magnetic resonance and brain science",
  "Embodied intelligence and robot control",
];

const stack = [
  { label: "Languages", items: "Python, C/C++, TypeScript" },
  { label: "Web and Backend", items: "FastAPI, SQLAlchemy 2.0, Pydantic V2, React 18, Vite, Tailwind CSS" },
  { label: "Signals and Science", items: "NumPy, SciPy, MNE-Python, wfdb, Google OR-Tools" },
  {
    label: "Deep Learning",
    items: "PyTorch, RAG (vector + BM25 + RRF), knowledge graphs, BGE embeddings, Weights & Biases, HuggingFace Hub",
  },
  { label: "Data and Visualization", items: "Pandas, Matplotlib, Seaborn, ECharts, D3.js, Recharts, Folium, Streamlit" },
  { label: "Systems", items: "Kafka, Redis, Docker Compose, Prometheus, structlog, Linux, Git" },
  { label: "Embedded and Robotics", items: "ESP32 / PlatformIO, ROS2 Humble, Gazebo Ignition, I2C / UART / BLE, CMake / colcon" },
  { label: "Finance and Drug Design", items: "FIX 4.4, matching engines, risk DSL, TWAP / VWAP, Schrödinger Maestro (Glide)" },
  { label: "Testing and Tools", items: "pytest, Hypothesis, LaTeX, Claude Code, OpenAI Codex" },
  { label: "English", items: "CET-4 636, CET-6 603" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="ab-section">
      <h2 className="ab-h2">{title}</h2>
      {children}
    </section>
  );
}

export default function AboutContent() {
  return (
    <div className="ab">
      <style>{`
        .ab {
          --ab-ink: #111111;
          --ab-ink-2: #575757;
          --ab-ink-3: #8c8c8c;
          --ab-rule: rgba(17, 17, 17, 0.12);
          max-width: 1120px;
          margin: 0 auto;
          padding: 56px 40px 96px;
          display: grid;
          grid-template-columns: 208px minmax(0, 1fr);
          gap: 72px;
          align-items: start;
          color: var(--ab-ink);
          font-size: 14.5px;
          line-height: 1.75;
        }

        .ab a {
          color: inherit;
          text-decoration: none;
          border-bottom: 1px solid rgba(17, 17, 17, 0.28);
          transition: border-color 0.15s ease, color 0.15s ease;
        }

        .ab a:hover {
          color: #000;
          border-bottom-color: #000;
        }

        /* ---- left rail ---- */
        .ab-rail {
          position: sticky;
          top: 48px;
        }

        .ab-avatar {
          width: 88px;
          height: 88px;
          display: block;
          object-fit: contain;
        }

        .ab-name {
          margin: 16px 0 0;
          font-size: 21px;
          font-weight: 600;
          line-height: 1.25;
          letter-spacing: 0.01em;
        }

        .ab-role {
          margin: 6px 0 0;
          color: var(--ab-ink-2);
          font-size: 13px;
          line-height: 1.6;
        }

        .ab-focus {
          margin: 14px 0 0;
          color: var(--ab-ink-3);
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 11.5px;
          letter-spacing: 0.02em;
        }

        .ab-rail-rule {
          margin: 20px 0;
          height: 1px;
          background: var(--ab-rule);
        }

        .ab-facts {
          display: grid;
          gap: 6px;
          color: var(--ab-ink-2);
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 11.5px;
          line-height: 1.6;
        }

        .ab-links {
          margin-top: 18px;
          display: flex;
          flex-wrap: wrap;
          gap: 6px 14px;
          font-size: 12.5px;
        }

        .ab-links a {
          border-bottom-color: rgba(17, 17, 17, 0.2);
        }

        /* ---- main column ---- */
        .ab-main {
          min-width: 0;
        }

        .ab-intro p {
          margin: 0;
          color: var(--ab-ink-2);
          font-size: 15px;
          line-height: 1.85;
        }

        .ab-intro p + p {
          margin-top: 0.9em;
        }

        .ab-section {
          margin-top: 44px;
          padding-top: 22px;
          border-top: 1px solid var(--ab-rule);
        }

        .ab-h2 {
          margin: 0 0 20px;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        /* entries */
        .ab-row {
          display: grid;
          grid-template-columns: 132px minmax(0, 1fr);
          gap: 20px;
          padding: 14px 0;
          border-bottom: 1px solid rgba(17, 17, 17, 0.06);
        }

        .ab-row:last-child {
          border-bottom: 0;
          padding-bottom: 0;
        }

        .ab-date {
          color: var(--ab-ink-3);
          font-family: var(--font-mono, ui-monospace, monospace);
          font-size: 11.5px;
          line-height: 1.9;
          white-space: nowrap;
        }

        .ab-row h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.5;
        }

        .ab-org {
          margin: 2px 0 0;
          color: var(--ab-ink-2);
          font-size: 13px;
        }

        .ab-text {
          margin: 7px 0 0;
          color: var(--ab-ink-2);
          font-size: 13.5px;
          line-height: 1.78;
        }

        /* projects */
        .ab-proj {
          padding: 14px 0;
          border-bottom: 1px solid rgba(17, 17, 17, 0.06);
        }

        .ab-proj:first-of-type {
          padding-top: 0;
        }

        .ab-proj:last-child {
          border-bottom: 0;
          padding-bottom: 0;
        }

        .ab-proj h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.5;
        }

        .ab-proj-sub {
          margin: 3px 0 0;
          color: var(--ab-ink-3);
          font-size: 12.5px;
          line-height: 1.6;
        }

        /* education */
        .ab-edu {
          display: grid;
          grid-template-columns: 44px minmax(0, 1fr);
          gap: 18px;
          padding: 16px 0;
          border-bottom: 1px solid rgba(17, 17, 17, 0.06);
        }

        .ab-edu:first-of-type {
          padding-top: 0;
        }

        .ab-edu:last-child {
          border-bottom: 0;
          padding-bottom: 0;
        }

        .ab-edu img {
          width: 44px;
          height: 44px;
          object-fit: contain;
          display: block;
        }

        .ab-edu-head {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 4px 12px;
        }

        .ab-edu-head h3 {
          margin: 0;
          font-size: 15px;
          font-weight: 600;
        }

        /* awards */
        .ab-award {          display: grid;
          grid-template-columns: 72px minmax(0, 1fr);
          gap: 18px;
          padding: 9px 0;
          align-items: baseline;
        }

        .ab-award h3 {
          margin: 0;
          font-size: 13.5px;
          font-weight: 500;
          line-height: 1.6;
        }

        .ab-award span {
          color: var(--ab-ink-3);
          font-size: 12.5px;
        }

        /* activities */
        .ab-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 26px 40px;
        }

        .ab-grid h3 {
          margin: 0 0 8px;
          font-size: 13px;
          font-weight: 600;
        }

        .ab-grid ul {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .ab-grid li {
          position: relative;
          padding-left: 12px;
          color: var(--ab-ink-2);
          font-size: 13px;
          line-height: 1.72;
        }

        .ab-grid li + li {
          margin-top: 3px;
        }

        .ab-grid li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.72em;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: var(--ab-ink-3);
        }

        /* interests */
        .ab-interests {
          margin: 0;
          color: var(--ab-ink-2);
          font-size: 13.5px;
          line-height: 1.9;
        }

        .ab-stack {
          margin-top: 22px;
          display: grid;
          gap: 8px;
          font-size: 13px;
          line-height: 1.75;
        }

        .ab-stack div {
          display: grid;
          grid-template-columns: 170px minmax(0, 1fr);
          gap: 18px;
        }

        .ab-stack dt {
          color: var(--ab-ink-3);
          font-size: 12px;
          font-family: var(--font-mono, ui-monospace, monospace);
          padding-top: 1px;
        }

        .ab-stack dd {
          margin: 0;
          color: var(--ab-ink-2);
        }

        .ab-foot {
          margin-top: 56px;
          padding-top: 16px;
          border-top: 1px solid var(--ab-rule);
          color: var(--ab-ink-3);
          font-size: 12px;
          font-family: var(--font-mono, ui-monospace, monospace);
        }

        @media (max-width: 860px) {
          .ab {
            grid-template-columns: 1fr;
            gap: 36px;
            padding: 36px 22px 64px;
          }

          .ab-rail {
            position: static;
            display: grid;
            grid-template-columns: 72px minmax(0, 1fr);
            gap: 4px 16px;
            align-items: start;
          }

          .ab-avatar {
            width: 72px;
            height: 72px;
            grid-row: span 2;
          }

          .ab-name {
            margin-top: 0;
            font-size: 19px;
          }

          .ab-focus,
          .ab-rail-rule {
            display: none;
          }

          .ab-facts {
            grid-column: 1 / -1;
            grid-auto-flow: column;
            justify-content: start;
            gap: 16px;
            margin-top: 12px;
          }

          .ab-links {
            grid-column: 1 / -1;
            margin-top: 12px;
          }

          .ab-row,
          .ab-award,
          .ab-stack div {
            grid-template-columns: 1fr;
            gap: 4px;
          }

          .ab-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }
        }
      `}</style>

      <aside className="ab-rail">
        <img className="ab-avatar" src="/images/avatar_without_background.png" alt="Yiheng Chen" />
        <h1 className="ab-name">{profile.name}</h1>
        <p className="ab-role">
          {profile.role}
          <br />
          {profile.affiliation}
        </p>
        <p className="ab-focus">{profile.focus}</p>
        <div className="ab-rail-rule" />
        <div className="ab-facts">
          <span>{profile.gpa}</span>
          <span>{profile.place}</span>
        </div>
        <div className="ab-links">
          {profile.links.map((link) =>
            link.href.startsWith("/") ? (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ) : (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ),
          )}
        </div>
      </aside>

      <main className="ab-main">
        <div className="ab-intro">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <Section title="Education">
          {education.map((entry) => (
            <article key={entry.school} className="ab-edu">
              <img src={entry.logo} alt={entry.alt} />
              <div>
                <div className="ab-edu-head">
                  <h3>{entry.school}</h3>
                  <span className="ab-date">{entry.date}</span>
                </div>
                <p className="ab-org">{entry.org}</p>
                <p className="ab-text">{entry.detail}</p>
              </div>
            </article>
          ))}
        </Section>

        <Section title="Research Experience">
          {research.map((entry) => (
            <article key={`${entry.date}-${entry.title}`} className="ab-row">
              <span className="ab-date">{entry.date}</span>
              <div>
                <h3>{entry.title}</h3>
                <p className="ab-org">{entry.org}</p>
                <p className="ab-text">{entry.detail}</p>
              </div>
            </article>
          ))}
        </Section>

        <Section title="Selected Projects">
          {projects.map((project) => (
            <article key={project.title} className="ab-proj">
              <h3>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.title}
                </a>
              </h3>
              <p className="ab-proj-sub">{project.subtitle}</p>
              <p className="ab-text">{project.text}</p>
            </article>
          ))}
        </Section>

        <Section title="Honors and Awards">
          {awards.map((award) => (
            <article key={`${award.date}-${award.title}`} className="ab-award">
              <span className="ab-date">{award.date}</span>
              <div>
                <h3>{award.title}</h3>
                <span>{award.note}</span>
              </div>
            </article>
          ))}
        </Section>

        <Section title="Activities and Practice">
          <div className="ab-grid">
            {activities.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Research Interests and Technical Stack">
          <p className="ab-interests">{interests.join(", ")}.</p>
          <dl className="ab-stack">
            {stack.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <footer className="ab-foot">Yiheng Chen · cyhkbl.qzz.io</footer>
      </main>
    </div>
  );
}
