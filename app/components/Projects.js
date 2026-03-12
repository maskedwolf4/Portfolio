'use client';

import styles from './Projects.module.css';

const projects = [
    {
        title: 'Customer Churn Prediction',
        description: 'End-to-end MLOps pipeline for predicting customer churn — complete with model training, experiment tracking, and deployment-ready architecture.',
        tags: ['Python', 'MLflow', 'Scikit-Learn', 'MLOps'],
        domain: 'MLOps',
        link: 'https://github.com/maskedwolf4/Customer-Churn-Prediction',
    },
    {
        title: 'Agentic AI Trip Planner',
        description: 'An intelligent trip planning agent powered by AI that autonomously researches destinations, builds itineraries, and provides personalized travel recommendations.',
        tags: ['Python', 'CrewAI', 'LLMs', 'Agentic AI'],
        domain: 'AI Agents',
        link: 'https://github.com/maskedwolf4/Agentic-AI-Trip-Planner',
    },
    {
        title: 'Colorectal Cancer Survival Prediction',
        description: 'ML-driven survival prediction model for colorectal cancer patients — applying bioinformatics and data science to clinical oncology data.',
        tags: ['Python', 'Pandas', 'Scikit-Learn', 'Bioinformatics'],
        domain: 'Healthcare ML',
        link: 'https://github.com/maskedwolf4/Colorectal-Cancer-Survival-Prediction',
    },
    {
        title: 'Guns Object Detection',
        description: 'Real-time firearm detection system built with PyTorch deep learning — trained on custom datasets for security and surveillance applications.',
        tags: ['PyTorch', 'Computer Vision', 'Deep Learning', 'YOLO'],
        domain: 'Computer Vision',
        link: 'https://github.com/maskedwolf4/Guns-Object-Detection-using-Pytorch',
    },
    {
        title: 'IDC Challenge Hackathon',
        description: 'Hackathon-winning data science solution — end-to-end ML pipeline with feature engineering, model selection, and business-ready insights on Databricks.',
        tags: ['PySpark', 'Databricks', 'MLflow', 'Data Engineering'],
        domain: 'Data Engineering',
        link: 'https://github.com/maskedwolf4/IDC-Challenge-Hackathon',
    },
    {
        title: 'Anime Recommender System',
        description: 'Content-based and collaborative filtering recommendation engine that suggests anime based on user preferences and viewing history.',
        tags: ['Python', 'Pandas', 'Scikit-Learn', 'RecSys'],
        domain: 'ML',
        link: 'https://github.com/maskedwolf4/Anime-Recommender-System',
    },
    {
        title: 'Hotel Reservation Prediction',
        description: 'Predictive model for hotel booking cancellations — leveraging feature engineering and ensemble methods to forecast reservation outcomes.',
        tags: ['Python', 'XGBoost', 'Pandas', 'Data Science'],
        domain: 'ML',
        link: 'https://github.com/maskedwolf4/Hotel-Reservation-Prediction',
    },
];

export default function Projects() {
    return (
        <section id="projects" className={`section ${styles.projects}`}>
            <div className="container">
                <div className="section-header fade-in">
                    <p className="section-label">Projects</p>
                    <h2 className="section-title">Things I&apos;ve built.</h2>
                    <p className="section-subtitle">
                        A selection of projects that showcase my engineering approach.
                    </p>
                </div>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <a key={index} href={project.link} target="_blank" rel="noopener noreferrer" className={`${styles.card} fade-in`}>
                            <div className={styles.cardTop}>
                                <span className={styles.domain}>{project.domain}</span>
                                <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 17l9.2-9.2M17 17V7H7" />
                                </svg>
                            </div>

                            <h3 className={styles.cardTitle}>{project.title}</h3>
                            <p className={styles.cardDesc}>{project.description}</p>

                            <div className={styles.tags}>
                                {project.tags.map((tag, j) => (
                                    <span key={j} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
