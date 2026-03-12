'use client';

import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLinkClick = () => setMobileOpen(false);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                <a href="#hero" className={styles.logo}>
                    <span className={styles.logoAccent}>&lt;</span>
                    MW
                    <span className={styles.logoAccent}>/&gt;</span>
                </a>

                <ul className={`${styles.links} ${mobileOpen ? styles.open : ''}`}>
                    {navLinks.map(link => (
                        <li key={link.href}>
                            <a href={link.href} onClick={handleLinkClick}>{link.label}</a>
                        </li>
                    ))}
                    <li className={styles.ctaItem}>
                        <a href="#contact" className={styles.cta} onClick={handleLinkClick}>Hire Me</a>
                    </li>
                </ul>

                <button
                    className={`${styles.hamburger} ${mobileOpen ? styles.active : ''}`}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}
