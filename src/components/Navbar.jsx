import { useRef, useState } from 'react';
import { HiArrowUpRight, HiBars3, HiXMark } from 'react-icons/hi2';
import { personalInfo } from '../data';
import cvUrl from '../assets/Ibrahim_Albatrawshy_Resum.pdf?url';
import ThemeToggle from './ThemeToggle';

const navLinks = [
    ['Projects', '#projects'],
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Skills', '#skills'],
    ['How I work', '#how-i-work'],
    ['Contact', '#contact'],
];

export default function Navbar({ homePath = '' }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButton = useRef(null);

    function closeOnEscape(event) {
        if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuButton.current.focus();
        }
    }

    return (
        <header className="site-header" onKeyDown={closeOnEscape}>
            <div className="shell nav-inner">
                <a className="wordmark" href={`${homePath}#home`} onClick={() => setMenuOpen(false)}>
                    <img className="wordmark-icon" src="/developer-avatar.png" width="34" height="34" alt="" />
                    {personalInfo.name}
                </a>
                <div className="nav-actions">
                    <ThemeToggle />
                    <button
                        ref={menuButton}
                        className="menu-toggle"
                        type="button"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        aria-controls="site-navigation"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <HiXMark /> : <HiBars3 />}
                    </button>
                </div>
                <nav aria-label="Main navigation" id="site-navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
                    {navLinks.map(([label, href]) => (
                        <a key={href} href={`${homePath}${href}`} onClick={() => setMenuOpen(false)}>{label}</a>
                    ))}
                    <a className="cv-link" href={cvUrl} target="_blank" rel="noreferrer">
                        View CV <HiArrowUpRight aria-hidden="true" />
                    </a>
                </nav>
            </div>
        </header>
    );
}
