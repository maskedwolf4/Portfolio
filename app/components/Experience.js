'use client';

import styles from './Experience.module.css';

const experiences = [
    {
        type: 'work',
        role: 'AI Engineer',
        company: 'Business xData',
        location: 'Remote, India',
        period: 'Dec 2025 – Jan 2026',
        tech: ['Python', 'FastAPI', 'CrewAI', 'n8n', 'LangSmith'],
        highlights: [
            'Built AI Agents using CrewAI with LangSmith monitoring for cost optimization',
            'Reduced feature response time by 5000ms via async programming',
            'Developed pipeline architecture for image/video UGC generation',
        ],
    },
    {
        type: 'work',
        role: 'Gen AI Intern',
        company: 'GrowHut',
        location: 'Remote, India',
        period: 'Jul 2025 – Aug 2025',
        tech: ['Python', 'FastAPI', 'AWS Lambda', 'LangGraph', 'WebSockets'],
        highlights: [
            'Engineered AI Agent with GCP Mail & Calendar APIs using LangGraph',
            'Optimized AWS Lambda for real-time transcription with WebSocket integration',
            'Integrated Mem0 for contextual memory management in chat applications',
        ],
    },
    {
        type: 'work',
        role: 'Data Scientist Intern',
        company: 'Zummitlabs',
        location: 'Remote, India',
        period: 'Nov 2024 – Apr 2025',
        tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
        highlights: [
            'Spearheaded analysis of large datasets, extracting actionable insights',
            'Built a collaborative filtering recommendation system from scratch',
            'Translated business requirements into technical specifications cross-functionally',
        ],
    },
    {
        type: 'education',
        role: 'B.Sc. Bioinformatics',
        company: 'Deogiri College',
        location: 'Chhatrapati Sambhajinagar',
        period: 'Graduated July 2025',
        tech: ['Bioinformatics', 'Data Analysis', 'Computational Biology'],
        highlights: [
            'Coursework: Computer Science, Molecular Biology, Genetics, Cell Biology',
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className={`section ${styles.experience}`}>
            <div className="container">
                <div className="section-header fade-in">
                    <p className="section-label">Experience</p>
                    <h2 className="section-title">Where I&apos;ve worked.</h2>
                </div>

                <div className={styles.timeline}>
                    {experiences.map((exp, index) => (
                        <div key={index} className={`${styles.item} fade-in`}>
                            <div className={styles.line}>
                                <div className={styles.dot}>
                                    {exp.type === 'education' ? (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                                            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                            <path d="M6 12v5c3 3 9 3 12 0v-5" />
                                        </svg>
                                    ) : (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                                            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                                            <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                                        </svg>
                                    )}
                                </div>
                            </div>

                            <div className={styles.content}>
                                <div className={styles.header}>
                                    <div>
                                        <h3 className={styles.role}>{exp.role}</h3>
                                        <p className={styles.company}>
                                            {exp.company} <span className={styles.location}>· {exp.location}</span>
                                        </p>
                                    </div>
                                    <span className={styles.period}>{exp.period}</span>
                                </div>

                                <ul className={styles.highlights}>
                                    {exp.highlights.map((h, j) => (
                                        <li key={j}>{h}</li>
                                    ))}
                                </ul>

                                <div className={styles.tech}>
                                    {exp.tech.map((t, j) => (
                                        <span key={j} className={styles.techTag}>{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
