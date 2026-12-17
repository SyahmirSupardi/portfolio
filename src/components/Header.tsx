import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const Header = () => {
  return (
    <section id="about" className="hero section-wrap" aria-labelledby="hero-title">
      <div className="poster-heading">
        <p className="poster-kicker"><span>PERSONAL FILE</span><span>NO. 01 — DATA &amp; GAMES</span></p>
        <h1 id="hero-title">DATA &amp; GAME <span>PORTFOLIO</span></h1>
        <p className="poster-subtitle">ANALYSIS · REPORTING · GAME DEVELOPMENT</p>
      </div>

      <div className="hero-board">
        <aside className="portfolio-ticket" aria-label="SQL, dashboards, and business analysis">
          <span className="ticket-serial">NO. 01 / DATA</span>
          <span className="ticket-main">DATA / ANALYSIS / REPORTING</span>
          <span className="ticket-barcode" aria-hidden="true" />
          <span className="ticket-footer">FIELD NOTES · 01</span>
        </aside>

        <div className="identity-card">
          <span className="paper-tape tape-top" aria-hidden="true" />
          <figure className="portrait-frame">
            <img
              src="/projects/syahmir-portrait-2026.jpeg"
              alt="Syahmir Supardi"
              width="810"
              height="1080"
              fetchPriority="high"
            />
            <figcaption>PORTRAIT / 01</figcaption>
          </figure>

          <div className="identity-details">
            <div className="identity-topline">
              <span className="identity-label">PERSONAL DATA</span>
              <span className="open-stamp"><i /> OPEN TO WORK</span>
            </div>
            <h2>Syahmir<br />Supardi</h2>
            <p className="identity-role">
              <span>DATA ANALYST</span>
              <span>AI DATA ANNOTATOR</span>
              <span>NARRATIVE DESIGNER</span>
            </p>
            <p className="identity-intro">
              I’m a data analyst with 2+ years of experience turning multi-source data into dashboards, KPI frameworks, and forecasts. As a Research Officer at the Ministry of Health Malaysia, I built dashboards and analysis that supported decisions by senior management. Today I’m a Data Annotator at Appen, producing high-quality training data for AI and machine-learning models, while pursuing a Bachelor of Computer Science (Hons.) at UiTM.
            </p>
            <p className="identity-intro">
              I’m also the founder of KenyalangKu, where I use narrative design to create Malaysian game worlds that bring local culture to players. As an ambassador for KrackedDevs, I support a builder-led community, school, and product lab that works with companies and government to turn talent into shipped work.
            </p>

            <div className="identity-links">
              <a href="mailto:syahmirsupardi@gmail.com">EMAIL <FiArrowUpRight aria-hidden="true" /></a>
              <a href="https://github.com/SyahmirSupardi" target="_blank" rel="noreferrer">GITHUB <FiGithub aria-hidden="true" /></a>
              <a href="https://www.linkedin.com/in/syahmir-supardi" target="_blank" rel="noreferrer">LINKEDIN <FiLinkedin aria-hidden="true" /></a>
              <a href="mailto:syahmirsupardi@gmail.com?subject=CV%20request">REQUEST CV <FiMail aria-hidden="true" /></a>
            </div>
            <span className="identity-barcode" aria-hidden="true" />
          </div>

          <span className="paper-tape tape-side" aria-hidden="true" />
          <span className="hero-stamp" aria-hidden="true">DATA<br />WITH<br />INTENT</span>
        </div>
      </div>

      <a className="scroll-note" href="#toolkit"><FiArrowDownRight aria-hidden="true" /> SCROLL TO EXPLORE</a>
    </section>
  )
}

export default Header
