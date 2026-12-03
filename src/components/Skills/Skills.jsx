import { skills } from '../../data/portfolio';
import styles from './Skills.module.css';

export function Skills() {
  const cmsAndLanguages = [
    ...(skills.cmsPlatform || []),
    ...(skills.languages || [])
  ];

  const frameworksAndApis = [
    ...(skills.aemFrameworks || []),
    ...(skills.apisAndHeadless || []),
    ...(skills.buildAndDevOps || [])
  ];

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionLabel}>Skills</span>
          <h2 className={styles.sectionTitle}>Technologies</h2>
        </div>

        {cmsAndLanguages.length > 0 && (
          <div className={styles.skillSection}>
            <h3 className={styles.skillGroupTitle}>CMS Platform & Languages</h3>
            <div className={styles.tagCloud}>
              {cmsAndLanguages.map((skill) => (
                <span key={skill} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {frameworksAndApis.length > 0 && (
          <div className={styles.skillSection}>
            <h3 className={styles.skillGroupTitle}>Frameworks, APIs & DevOps</h3>
            <div className={styles.tagCloud}>
              {frameworksAndApis.map((skill) => (
                <span key={skill} className={styles.skillTag}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {skills.tools && skills.tools.length > 0 && (
          <div className={styles.skillSection}>
            <h3 className={styles.skillGroupTitle}>Development Tools</h3>
            <div className={styles.tagCloud}>
              {skills.tools.map((tool) => (
                <span key={tool} className={styles.skillTag}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
