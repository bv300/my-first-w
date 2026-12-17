'use client';

import styles from './SectionLoader.module.css';

interface SectionLoaderProps {
  isLoading?: boolean;
  fullHeight?: boolean;
}

export default function SectionLoader({
  isLoading = true,
  fullHeight = false,
}: SectionLoaderProps) {
  if (!isLoading) return null;

  return (
    <div className={`${styles.container} ${fullHeight ? styles.fullHeight : ''}`}>
      <div className={styles.spinner}>
        <div className={styles.spinnerRing}></div>
        <div className={styles.spinnerRing}></div>
        <div className={styles.spinnerRing}></div>
      </div>
      <p className={styles.loadingText}>Loading...</p>
    </div>
  );
}
