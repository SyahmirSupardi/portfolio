type Job = {
  role: string
  org: string
  place: string
  dates: string
  current?: boolean
  points: string[]
}

type Certificate = {
  title: string
  issuer: string
  date: string
}

const jobs: Job[] = [
  {
    role: 'Data Annotator',
    org: 'Appen AI Sdn Bhd',
    place: 'Kuala Lumpur',
    dates: 'Oct 2026 – Present',
    current: true,
    points: [
      'Annotate, label and review data to produce high-quality training data for AI and machine-learning models.',
      'Run quality checks to keep annotations accurate and consistent, and flag unclear cases to the project team.',
    ],
  },
  {
    role: 'Research Officer',
    org: 'Kementerian Kesihatan Malaysia',
    place: 'Putrajaya',
    dates: 'Nov 2024 – Sep 2026',
    points: [
      'Collected, validated and analysed data across departments to support planning and performance monitoring.',
      'Built interactive dashboards with predictive and AI-assisted analytics for senior management.',
    ],
  },
  {
    role: 'Data Entry',
    org: 'Indoleads.com',
    place: 'Kuala Lumpur',
    dates: 'Jul 2023 – Sep 2024',
    points: [
      'Entered, reviewed and validated large volumes of customer and financial records.',
    ],
  },
]

const certificates: Certificate[] = [
  { title: 'Game Design Professional Certificate', issuer: 'Epic Games / Coursera', date: 'Nov 2026' },
  { title: 'Google AI Professional Certificate', issuer: 'Google / Coursera', date: 'Oct 2026' },
  { title: 'Google Advanced Data Analytics', issuer: 'Google / Coursera', date: 'Aug 2024' },
  { title: 'Google Data Analytics', issuer: 'Google / Coursera', date: 'Jun 2023' },
]

const Record = () => {
  return (
    <section id="experience" className="section-wrap record-section" aria-labelledby="record-title">
      <div className="section-label-row">
        <span>04 / THE RECORD</span>
        <span>EXPERIENCE · CERTIFICATES</span>
      </div>

      <div className="record-grid">
        <div className="record-paper">
          <span className="paper-tape record-tape" aria-hidden="true" />
          <p className="record-kicker">WORK HISTORY</p>
          <h2 id="record-title">Experience</h2>
          <ol className="record-timeline">
            {jobs.map((job) => (
              <li key={`${job.org}-${job.role}`} className={job.current ? 'is-current' : undefined}>
                <div className="record-job-head">
                  <h3>{job.role}</h3>
                  <span className="record-dates">{job.dates}</span>
                </div>
                <p className="record-org">{job.org} · {job.place}</p>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className="record-certs">
          <p className="record-kicker">CERTIFIED</p>
          <h2>Certificates</h2>
          <ul>
            {certificates.map((cert) => (
              <li key={cert.title}>
                <strong>{cert.title}</strong>
                <span>{cert.issuer} · {cert.date}</span>
              </li>
            ))}
          </ul>
          <p className="record-edu">
            <small>EDUCATION</small>
            Bachelor of Computer Science (Hons.), UiTM · 2025 – Present
          </p>
        </div>
      </div>
    </section>
  )
}

export default Record
