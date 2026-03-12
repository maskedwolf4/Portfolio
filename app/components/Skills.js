'use client';

import styles from './Skills.module.css';

const skillCategories = [
    {
        category: 'Languages',
        skills: ['Python', 'JavaScript', 'SQL'],
    },
    {
        category: 'Backend',
        skills: ['FastAPI', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Redis', 'WebSockets', 'SQLAlchemy'],
    },
    {
        category: 'AI & LLMs',
        skills: ['LangChain', 'LangGraph', 'CrewAI', 'RAG', 'MCP', 'FAISS', 'OpenAI', 'Groq', 'Gemini', 'Mem0', 'n8n'],
    },
    {
        category: 'ML & Deep Learning',
        skills: ['Scikit-Learn', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    },
    {
        category: 'Cloud & MLOps',
        skills: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'MLflow', 'DVC', 'Weights & Biases', 'CI/CD', 'GitHub Actions', 'Airflow', 'Model Serving'],
    },
    {
        category: 'Mathematics',
        skills: ['Linear Algebra', 'Statistics', 'Hypothesis Testing', 'A/B Testing', 'Time Series'],
    },
    {
        category: 'Bioinformatics',
        skills: ['Molecular Docking', 'Sequence Analysis', 'NGS Analysis', 'RNA-seq', 'Phylogenetics', 'BLAST', 'PyMOL', 'AutoDock'],
    },
];

export default function Skills() {
    return (
        <section id="skills" className={`section ${styles.skills}`}>
            <div className="container">
                <div className="section-header fade-in">
                    <p className="section-label">Skills & Tools</p>
                    <h2 className="section-title">My tech stack.</h2>
                    <p className="section-subtitle">
                        Tools and technologies I use to build data-driven solutions.
                    </p>
                </div>

                <div className={styles.grid}>
                    {skillCategories.map((group, i) => (
                        <div key={i} className={`${styles.group} fade-in`}>
                            <h3 className={styles.category}>{group.category}</h3>
                            <div className={styles.pills}>
                                {group.skills.map((skill, j) => (
                                    <span key={j} className={styles.pill}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
