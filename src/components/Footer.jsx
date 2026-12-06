import { HiArrowUp, HiArrowUpRight } from 'react-icons/hi2';
import { personalInfo } from '../data';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="shell footer-inner">
                <p>&copy; {new Date().getFullYear()} {personalInfo.name}</p>
                <div className="footer-links">
                    {personalInfo.socials.filter(social => social.label !== 'Email').map(social => (
                        <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                            {social.label} <HiArrowUpRight aria-hidden="true" />
                        </a>
                    ))}
                    <a href="#home">Back to top <HiArrowUp aria-hidden="true" /></a>
                </div>
            </div>
        </footer>
    );
}
