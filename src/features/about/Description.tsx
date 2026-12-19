import styles from './about.module.scss';

export default function Description() {
  return (
    <div className={styles.wrapper}>
      <p>
        I&apos;m a software engineer with over two years of production experience across frontend,
        backend, and database systems, currently pursuing a Master&apos;s in{' '}
        <span className={styles.highlight}>Artificial Intelligence and Innovative Applications</span>{' '}
        at <span className={styles.highlight}>National Dong Hwa University</span> in Hualien, Taiwan.
        My graduate research focuses on Information Retrieval and Retrieval-Augmented Generation
        (RAG), bridging practical AI techniques with everyday software products.
      </p>

      <p>
        At <span className={styles.highlight}>PT Ganda Visi Jayatama (Concise)</span>, I started
        part time building Node.js REST APIs and PostgreSQL schemas for a shrimp farm management
        system before moving full time into frontend engineering, where I build real-time
        transaction dashboards for <span className={styles.highlight}>Pertamina</span> and coordinate
        frontend delivery with React and TypeScript. Earlier, I studied Informatics Engineering at
        Universitas Multimedia Nusantara, assisted teaching web fundamentals as a lab assistant, and
        interned on a React Native document-scanning app at PT Central Artificial Intelligence.
      </p>

      <p>
        Outside of work and research, I build personal tools like{' '}
        <span className={styles.highlight}>Bookroom</span> (an interactive pixel-art reading room),{' '}
        <span className={styles.highlight}>PaperTrace</span> (an account-free, key-based notebook),
        and the <span className={styles.highlight}>iVector Lab</span> academic website with a
        walkable virtual lab.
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
