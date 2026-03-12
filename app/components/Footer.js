'use client';

import { useState, useEffect } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
    const [year, setYear] = useState('');

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.inner}>
                    <div className={styles.left}>
                        <span className={styles.logo}>
                            <span className={styles.accent}>&lt;</span>MW<span className={styles.accent}>/&gt;</span>
                        </span>
                        <span className={styles.copy}>
                            © {year} Meet Wadekar. Built with precision.
                        </span>
                    </div>

                    <div className={styles.socials}>
                        <a href="https://github.com/maskedwolf4" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                            </svg>
                        </a>
                        <a href="https://www.linkedin.com/in/meet-wadekar-a254a8260/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                                <rect x="2" y="9" width="4" height="12" />
                                <circle cx="4" cy="4" r="2" />
                            </svg>
                        </a>
                        <a href="https://medium.com/@meetwadekar7" target="_blank" rel="noopener noreferrer" aria-label="Medium">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <path d="M7 8h10M7 12h10M7 16h6" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
