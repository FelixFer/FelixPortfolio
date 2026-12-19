import styles from './about.module.scss';

export default function Description() {
  return (
    <div className={styles.wrapper}>
      <p>
        I&apos;m a software engineer currently pursuing a Master&apos;s in{' '}
        <span className={styles.highlight}>Artificial Intelligence and Innovative Applications</span>{' '}
        at <span className={styles.highlight}>National Dong Hwa University</span> in Hualien, Taiwan.
        My research centers on Information Retrieval and Retrieval-Augmented Generation (RAG),
        exploring how practical AI methods can improve everyday software.
      </p>

      <p>
        On the engineering side, I work across the full web stack, from responsive interfaces in{' '}
        <span className={styles.highlight}>React</span> and{' '}
        <span className={styles.highlight}>TypeScript</span> to backend APIs and relational
        databases. I care most about clean architecture, reliable tooling, and turning complex
        workflows into software that feels straightforward to use.
      </p>

      <p>
        In my spare time, I like building small web tools and interactive experiments to test ideas
        in the browser. Once I get focused on a problem I find interesting, it is easy for me to
        lose track of time working on it.
      </p>

      <div className={styles.eduBlock}>
        <h3 className={styles.eduHeading}>Education</h3>
        <ul className={styles.eduList}>
          <li className={styles.eduItem}>
            <span className={styles.eduSchool}>National Dong Hwa University</span>
            <span className={styles.eduDegree}>
              Master of Artificial Intelligence and Innovative Applications
            </span>
            <span className={styles.eduMeta}>
              Sep 2026 - Expected Jun 2028 · Hualien, Taiwan · Research: IR &amp; RAG
            </span>
          </li>
          <li className={styles.eduItem}>
            <span className={styles.eduSchool}>Universitas Multimedia Nusantara (UMN)</span>
            <span className={styles.eduDegree}>
              B.Sc. Informatics Engineering · GPA 3.84 / 4.00
            </span>
            <span className={styles.eduMeta}>
              2019 - 2023 · Tangerang, Indonesia · Thesis: Korean Hangul Syllable Classification
              (CNN)
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
