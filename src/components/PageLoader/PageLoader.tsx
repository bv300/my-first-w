'use client';

import { useEffect, useState } from 'react';
import styles from './PageLoader.module.css';

const LOADING_DELAY = 1000; // 1 second delay before page becomes interactive

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Show loader for initial page load
    const timer = setTimeout(() => setIsLoading(false), LOADING_DELAY);

    return () => clearTimeout(timer);
  }, []);

  // Disable body scroll while loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
      document.body.style.pointerEvents = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.pointerEvents = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.pointerEvents = '';
    };
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className={styles.loaderContainer}>
      <div className={styles.loader}>
        <div className={styles.dot}></div>
        <div className={styles.dot}></div>
        <div className={styles.dot}></div>
        <div className={styles.dot}></div>
      </div>
    </div>
  );
}
