import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import HowIWork from './components/HowIWork';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorPanda from './components/CursorPanda';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
    return (
        <>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Navbar />
            <main id="main-content" tabIndex={-1}>
                <Hero />
                <div className="landscape-section landscape-cherry">
                    <div className="landscape-view" aria-hidden="true" />
                    <Projects />
                </div>
                <div className="landscape-section landscape-peach">
                    <div className="landscape-view" aria-hidden="true" />
                    <About />
                    <Experience />
                    <Skills />
                    <HowIWork />
                    <Contact />
                </div>
            </main>
            <Footer />
            <CursorPanda />
            <Analytics />
            <SpeedInsights />
        </>
    );
}
