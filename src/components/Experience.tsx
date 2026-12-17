import type { ComponentType } from 'react'
import { PiMicrosoftExcelLogoFill } from 'react-icons/pi'
import { SiTableau } from 'react-icons/si'

type IconComponent = ComponentType<{ 'aria-hidden'?: boolean; className?: string }>
type Skill = { name: string; icon?: string; Icon?: IconComponent }

// Power BI has no icon in Devicon or react-icons, so draw its bar-chart mark.
const PowerBiIcon: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" {...props}>
    <rect x="3" y="11" width="5" height="10" rx="1.2" />
    <rect x="9.5" y="7" width="5" height="14" rx="1.2" />
    <rect x="16" y="3" width="5" height="18" rx="1.2" />
  </svg>
)
type SkillCategory = { name: string; skills: Skill[] }

const skillCategories: SkillCategory[] = [
  {
    name: 'Data Analyst',
    skills: [
      { name: 'Tableau', Icon: SiTableau },
      { name: 'Power BI', Icon: PowerBiIcon },
      { name: 'Streamlit', icon: 'streamlit-plain' },
      { name: 'PostgreSQL', icon: 'postgresql-plain' },
      { name: 'MySQL', icon: 'mysql-plain' },
      { name: 'Python', icon: 'python-plain' },
      { name: 'Excel', Icon: PiMicrosoftExcelLogoFill },
    ],
  },
  {
    name: 'Game Dev',
    skills: [
      { name: 'Unreal Engine 5', icon: 'unrealengine-original' },
      { name: 'Unity', icon: 'unity-plain' },
      { name: 'Godot', icon: 'godot-plain' },
      { name: 'Blender', icon: 'blender-original' },
      { name: 'Notion', icon: 'notion-plain' },
    ],
  },
  {
    name: 'Software Dev',
    skills: [
      { name: 'React', icon: 'react-original' },
      { name: 'React Native', icon: 'reactnative-original' },
      { name: 'Django', icon: 'django-plain' },
      { name: 'PHP', icon: 'php-plain' },
      { name: 'Git', icon: 'git-plain' },
      { name: 'Linux', icon: 'linux-plain' },
    ],
  },
]

const Experience = () => {
  return (
    <section id="toolkit" className="section-wrap skills-section" aria-labelledby="toolkit-title">
      <div className="section-label-row">
        <span>03 / THE TOOLKIT</span>
        <span>TOOLS OF THE TRADE</span>
      </div>

      <div className="skills-board">
        <span className="paper-tape skills-tape" aria-hidden="true" />
        <div className="skills-board-heading">
          <p>ANALYSIS · REPORTING · CODE</p>
          <h2 id="toolkit-title">Skills</h2>
          <span className="skills-board-note">Tools I use to analyze data, shape game worlds, and build software.</span>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article className="skill-category" key={category.name}>
              <h3>{category.name}</h3>
              <div className="skill-icon-stack">
                {category.skills.map(({ name, icon, Icon }) => {
                  const hasIcon = Boolean(icon || Icon)
                  return (
                    <span
                      className={`skill-icon-badge${hasIcon ? '' : ' skill-icon-badge--placeholder'}`}
                      data-name={name}
                      role="img"
                      aria-label={hasIcon ? name : `${name} icon unavailable`}
                      tabIndex={0}
                      key={name}
                    >
                      {icon && <i className={`devicon-${icon}`} aria-hidden="true" />}
                      {!icon && Icon && <Icon className="skill-icon-svg" aria-hidden />}
                      {!hasIcon && <span className="skill-icon-placeholder" aria-hidden="true">?</span>}
                    </span>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
