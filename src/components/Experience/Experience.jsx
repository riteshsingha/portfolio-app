import { experience } from '../../data/portfolio';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionLabel}>Experience</span>
          <h2 className={styles.sectionTitle}>Work History</h2>
        </div>

        <div className={styles.timeline}>
          {experience.map((item) => (
            <article key={item.id} className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <div>
                  <h3 className={styles.role}>{item.role}</h3>
                  <p className={styles.company}>{item.company}</p>
                </div>
                <span className={styles.period}>{item.period}</span>
              </div>

              <p className={styles.description}>{item.description}</p>

              {item.projects && item.projects.map((project, projectIndex) => (
                <div key={projectIndex} className={styles.project}>
                  <h4 className={styles.projectName}>{project.name}</h4>
                  <ul className={styles.achievements}>
                    {project.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className={styles.technologies}>
                {item.technologies.map((tech) => (
                  <span key={tech} className={styles.tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
