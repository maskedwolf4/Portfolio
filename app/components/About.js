'use client';

import styles from './About.module.css';

export default function About() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={`${styles.imageCol} fade-in`}>
                        <div className={styles.avatar}>
                            <div className={styles.avatarInner}>
                                <span className={styles.initials}>MW</span>
                            </div>
                            <div className={styles.avatarRing}></div>
                        </div>
                    </div>

                    <div className={`${styles.textCol} fade-in`}>
                        <p className="section-label">About</p>
                        <h2 className="section-title">Engineer by trade,<br />problem-solver by instinct.</h2>

                        <p className={styles.bio}>
                            I&apos;m Meet Wadekar — a Data &amp; AI Engineer with hands-on experience building
                            machine learning pipelines, AI agents, and production APIs. I&apos;ve worked across
                            startups building everything from recommendation systems to autonomous AI workflows
                            with CrewAI, LangGraph, and full-stack Python.
                        </p>

                        <p className={styles.bio}>
                            My background in Bioinformatics gives me a unique edge — I think in systems,
                            whether it&apos;s biological pathways or data architectures.
                        </p>

                        <div className={styles.philosophy}>
                            <div className={styles.philLine}></div>
                            <p className={styles.philText}>
                                &ldquo;I believe the best engineering is invisible — clean abstractions,
                                reliable pipelines, and models that just work in production.&rdquo;
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
