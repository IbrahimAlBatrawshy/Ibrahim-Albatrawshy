import { HiArrowDown, HiArrowUpRight } from 'react-icons/hi2';
import { personalInfo } from '../data';
import portrait from '../assets/profile-portrait.jpeg';
import sleepingKoala from '../assets/sleeping-koala.webp';

export default function Hero() {
    const [firstName, lastName] = personalInfo.name.split(' ');

    return (
        <section id="home" className="hero">
            <div className="shell hero-layout">
                <div className="hero-copy">
                    <p className="eyebrow hero-role">Software engineer</p>
                    <h1>{firstName} <span>{lastName}</span></h1>
                    <p className="hero-description">{personalInfo.tagline}</p>
                    <div className="hero-actions">
                        <a className="button button-primary" href="#projects">
                            View projects <HiArrowDown aria-hidden="true" />
                        </a>
                        <a className="button button-glass" href="#contact">
                            Get in touch <HiArrowUpRight aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <figure className="hero-figure">
                    <div className="portrait">
                        <img src={portrait} alt={personalInfo.name} width="1200" height="1600" fetchPriority="high" />
                    </div>
                    <img className="portrait-koala" src={sleepingKoala} alt="" width="492" height="170" decoding="async" />
                    <figcaption className="hero-socials">
                        {personalInfo.socials.filter(social => social.label !== 'Email').map(social => (
                            <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                                <social.icon aria-hidden="true" /> {social.label}
                            </a>
                        ))}
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
