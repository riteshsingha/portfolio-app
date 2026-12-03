import { aboutContent, certifications, awards } from '../../data/portfolio';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionLabel}>About</span>
          <h2 className={styles.sectionTitle}>Background</h2>
        </div>

        <div className={styles.content}>
          <p className={styles.summary}>{aboutContent.summary}</p>

          <div className={styles.highlights}>
            {aboutContent.highlights.map((highlight, index) => (
              <div key={index} className={styles.highlightItem}>
                <span className={styles.checkIcon} aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20,6 9,17 4,12" />
                  </svg>
                </span>
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.credentialsGrid}>
          <div className={styles.credentialSection}>
            <h3 className={styles.credentialTitle}>Certifications</h3>
            <div className={styles.credentialList}>
              {certifications.map((cert, index) => {
                const content = (
                  <>
                    <div className={styles.credentialIcon} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <circle cx="12" cy="8" r="6" />
                        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                      </svg>
                    </div>
                    <div className={styles.credentialContent}>
                      <span className={styles.credentialName}>
                        {cert.name}
                        {cert.url && (
                          <svg
                            className={styles.externalIcon}
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden="true"
                          >
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        )}
                      </span>
                      <span className={styles.credentialDetail}>{cert.detail}</span>
                      <span className={styles.credentialYear}>{cert.year}</span>
                    </div>
                  </>
                );

                return cert.url ? (
                  <a
                    key={index}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Verify ${cert.name} Credential`}
                    className={`${styles.credentialItem} ${styles.credentialLink}`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={index} className={styles.credentialItem}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.credentialSection}>
            <h3 className={styles.credentialTitle}>Awards</h3>
            <div className={styles.credentialList}>
              {awards.map((award, index) => (
                <div key={index} className={styles.credentialItem}>
                  <div className={styles.credentialIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2" />
                    </svg>
                  </div>
                  <div className={styles.credentialContent}>
                    <span className={styles.credentialName}>{award.title}</span>
                    <span className={styles.credentialDetail}>{award.summary}</span>
                    <span className={styles.credentialYear}>{award.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
