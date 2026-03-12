'use client';

import styles from './Hero.module.css';

// Deterministic pseudo-random based on index — same result on server & client
function seededRandom(seed) {
    const x = Math.sin(seed + 1) * 10000;
    return x - Math.floor(x);
}

export default function Hero() {
    return (
        <section id="hero" className={styles.hero}>
            <div className={styles.bgGrid}>
                {Array.from({ length: 60 }).map((_, i) => (
                    <div key={i} className={styles.dot} style={{
                        animationDelay: `${(seededRandom(i * 2) * 4).toFixed(3)}s`,
                        animationDuration: `${(3 + seededRandom(i * 2 + 1) * 4).toFixed(3)}s`,
                    }} />
                ))}
            </div>

            <div className={`container ${styles.content}`}>
                <div className={styles.badge}>
                    <span className={styles.badgeDot}></span>
                    Available for freelance work
                </div>

                <h1 className={styles.name}>
                    Meet <span className={styles.accent}>Wadekar</span>
                </h1>

                <p className={styles.title}>Data & AI Engineer</p>

                <p className={styles.tagline}>
                    I build intelligent systems that turn raw data into real business value —
                    <br className={styles.brDesktop} />
                    from ML pipelines to production APIs.
                </p>

                <div className={styles.actions}>
                    <a href="#projects" className="btn btn-primary">
                        View My Work
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 17l9.2-9.2M17 17V7H7" />
                        </svg>
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                        Let&apos;s Talk
                    </a>
                </div>

                <div className={styles.stats}>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>3+</span>
                        <span className={styles.statLabel}>Companies</span>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>10+</span>
                        <span className={styles.statLabel}>Projects Built</span>
                    </div>
                    <div className={styles.statDivider}></div>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>5s</span>
                        <span className={styles.statLabel}>Latency Reduced</span>
                    </div>
                </div>
            </div>

            <div className={styles.scrollHint}>
                <div className={styles.scrollLine}></div>
            </div>
        </section>
    );
}
