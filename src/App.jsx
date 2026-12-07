import Navbar from './components/Navbar';
import { useEffect } from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import HowIWork from './components/HowIWork';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorPanda from './components/CursorPanda';
import WaterTransition from './components/WaterTransition';
import ProjectDetails from './components/ProjectDetails';
import { projects } from './data';
import { projectDetails } from './projectDetails';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
    const slug = new URLSearchParams(window.location.search).get('project');
    const project = projects.find(item => item.slug === slug);
    const details = project && projectDetails[project.slug];

    useEffect(() => {
        if (!details && window.location.hash === '#projects-title') {
            document.getElementById('projects-title')?.scrollIntoView({ behavior: 'instant' });
        }
    }, [details]);

    return (
        <>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Navbar homePath={details ? './' : ''} />
            <main id="main-content" tabIndex={-1}>
                {details ? <ProjectDetails project={project} details={details} /> : (
                    <>
                        <Hero />
                        <div id="projects" className="landscape-section landscape-cherry">
                            <WaterTransition />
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
                    </>
                )}
            </main>
            <Footer top={details ? '#main-content' : '#home'} />
            <CursorPanda />
            <Analytics />
            <SpeedInsights />
        </>
    );
}
