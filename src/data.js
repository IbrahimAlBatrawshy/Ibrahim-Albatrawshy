import { FaGithub, FaLinkedin, FaEnvelope, FaCss3Alt, FaReact, FaNodeJs, FaHtml5, FaJava, FaCode, FaDatabase, FaDesktop, FaCheckCircle } from 'react-icons/fa';
import { SiTailwindcss, SiFlutter, SiDart, SiFirebase, SiJavascript, SiGit, SiPostman, SiTypescript, SiNextdotjs, SiAndroid, SiFigma, SiFastapi, SiPython, SiCplusplus, SiSharp, SiDotnet } from 'react-icons/si';

import hiddenTreasuresExplore from './assets/hidden-treasures-redesign-explore.webp';
import hiddenTreasuresEvents from './assets/hidden-treasures-redesign-events.webp';
import imgGradProject from './assets/horas.webp';
import imgMovieApp from './assets/escanorhub.webp';
import imgEducationApp from './assets/learning.webp';
import imgAsl from './assets/asl.webp';
import imgStoreManagement from './assets/systemstore-dashboard.png';

export const personalInfo = {
    name: "Ibrahim Al-Batrawshy",
    role: "Software Engineer | Flutter & React",
    tagline: "I build Flutter mobile apps, React websites, and Windows desktop software, including retail POS systems, online shops, and learning apps.",
    about: "I'm a junior software engineer with training in React at ITI and Flutter at DEPI. I've worked on responsive interfaces, Firebase sign-in, and apps that keep their state between sessions.",
    socials: [
        { label: "LinkedIn", icon: FaLinkedin, url: "https://www.linkedin.com/in/ibrahimal-batrawshy/" },
        { label: "GitHub", icon: FaGithub, url: "https://github.com/IbrahimAlBatrawshy" },
        { label: "Email", icon: FaEnvelope, url: "mailto:ibrahimalbatrawshy@gmail.com" }
    ]
};

export const skills = {
    "Languages": [
        { name: "Dart", icon: SiDart, color: "text-blue-400" },
        { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
        { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
        { name: "Python", icon: SiPython, color: "text-yellow-300" },
        { name: "C#", icon: SiSharp, color: "text-purple-400" },
        { name: "C++", icon: SiCplusplus, color: "text-blue-400" },
        { name: "Java", icon: FaJava, color: "text-red-500" }
    ],
    "Mobile": [
        { name: "Flutter", icon: SiFlutter, color: "text-blue-400" },
        { name: "Android SDK", icon: SiAndroid, color: "text-green-400" },
        { name: "Firebase Auth/Firestore", icon: SiFirebase, color: "text-amber-500" }
    ],
    "State Management": [
        { name: "Bloc / Cubit", icon: SiFlutter, color: "text-blue-400" },
        { name: "HydratedBloc", icon: SiFlutter, color: "text-cyan-400" },
        { name: "Provider", icon: FaReact, color: "text-cyan-300" },
        { name: "React Hooks", icon: FaReact, color: "text-cyan-400" }
    ],
    "Web Development": [
        { name: "React 19", icon: FaReact, color: "text-cyan-400" },
        { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
        { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
        { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-400" }
    ],
    "Desktop & Data": [
        { name: ".NET 10", icon: SiDotnet, color: "text-purple-400" },
        { name: "WPF / XAML", icon: FaDesktop, color: "text-blue-400" },
        { name: "MVVM", icon: FaCode, color: "text-blue-400" },
        { name: "EF Core", icon: SiDotnet, color: "text-purple-400" },
        { name: "SQL Server", icon: FaDatabase, color: "text-emerald-400" },
        { name: "xUnit", icon: FaCheckCircle, color: "text-green-400" }
    ],
    "Tools & Backend": [
        { name: "Firebase", icon: SiFirebase, color: "text-amber-500" },
        { name: "FastAPI", icon: SiFastapi, color: "text-emerald-400" },
        { name: "REST APIs", icon: FaNodeJs, color: "text-green-500" },
        { name: "PocketBase", icon: SiFirebase, color: "text-teal-400" },
        { name: "Git / GitHub", icon: SiGit, color: "text-orange-600" },
        { name: "Figma", icon: SiFigma, color: "text-pink-400" },
        { name: "Postman", icon: SiPostman, color: "text-orange-500" }
    ]
};


export const projects = [
    {
        id: 2,
        slug: "horas",
        shortTitle: "Horas",
        title: "Horas – AI Exam Proctoring System",
        description: "A team graduation project for online exams. Students take proctored assessments, and instructors review scores, alerts, and session reports.",
        tags: ["React 18", "Vite", "Tailwind CSS", "FastAPI", "WebSockets", "Gemini API"],
        category: "Front and Backend (Full Stack)",
        githubUrl: "https://github.com/Ali-Islam111/Horas",
        liveUrl: "#",
        image: imgGradProject
    },
    {
        id: 6,
        slug: "systemstore",
        device: "desktop",
        shortTitle: "SystemStore",
        title: "SystemStore – Store Management",
        description: "A bilingual Windows POS and inventory app for supermarkets. It supports barcode checkout, purchase receipts, customer credit, returns, and end-of-shift cash reconciliation.",
        tags: ["C#", ".NET 10", "WPF / XAML", "MVVM", "EF Core", "SQL Server", "xUnit"],
        category: "Desktop",
        githubUrl: "https://github.com/ibrahimalbatrawshy-web/StoreSystem",
        image: imgStoreManagement,
        imageAlt: "SystemStore's Arabic dashboard showing sales, stock levels, and recent invoices"
    },
    {
        id: 1,
        slug: "asl",
        device: "phone",
        shortTitle: "ASL Brand",
        title: "ASL Brand E-Commerce",
        description: "A clothing store with product variants, a checkout form validated with Zod, and orders recorded in Google Sheets.",
        tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Zod", "Google APIs"],
        category: "Front and Backend (Full Stack)",
        githubUrl: "https://github.com/IbrahimAlBatrawshy",
        liveUrl: "https://www.assl.store/",
        image: imgAsl
    },
    {
        id: 4,
        slug: "hidden-treasures",
        device: "iphone",
        shortTitle: "Hidden Treasures",
        title: "Hidden Treasures – DEPI",
        description: "A Flutter travel guide with a redesigned discovery experience for stays, dining, events, and car rentals, plus maps and saved places.",
        tags: ["Flutter", "Dart", "Material 3", "Hydrated BLoC"],
        category: "Flutter",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/Hidden-Treasures",
        image: hiddenTreasuresExplore,
        secondaryImage: hiddenTreasuresEvents,
        imageAlt: "Redesigned Hidden Treasures home screen with Siwa oasis artwork, travel categories, and featured stays"
    },
    {
        id: 3,
        slug: "movie-explorer",
        shortTitle: "Movie Explorer",
        title: "Movie Explorer App",
        description: "A React app for browsing movies from TMDB and saving titles to Favorites or Watch Later.",
        tags: ["React 19", "Vite", "TMDB API", "React Router v7", "Bootstrap 5"],
        category: "Front and Backend (Full Stack)",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/MoiveusingReactITI",
        liveUrl: "#",
        image: imgMovieApp
    },
    {
        id: 5,
        slug: "online-education",
        shortTitle: "Online Education",
        device: "phone",
        title: "Online Education App",
        description: "A Flutter learning app with PocketBase sign-in and course content that syncs in real time.",
        tags: ["Flutter", "Dart", "PocketBase", "Mobile", "Education"],
        category: "Flutter",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/Education-App",
        liveUrl: "#",
        image: imgEducationApp
    }
];

export const experience = [
    {
        id: 1,
        role: "Frontend Development Trainee",
        company: "Information Technology Institute (ITI)",
        duration: "08/2025 – 09/2025",
        description: "Built responsive single-page apps with React and Hooks. Used Tailwind CSS and Bootstrap and checked layouts across screen sizes and browsers."
    },
    {
        id: 2,
        role: "Cross-Platform Mobile App Developer",
        company: "DEPI — Digital Egypt Pioneers Initiative",
        duration: "07/2025 – 12/2025",
        description: "Worked on a cross-platform app using Flutter and Dart. Managed app state with Bloc and Cubit, integrated Firebase sign-in, and worked on real-time data sync."
    }
];

export const education = [
    {
        id: 1,
        degree: "Bachelor of Computer Science",
        institution: "Future Academy – Higher Future Institute For Specialized Technological Studies (Cairo, Egypt)",
        duration: "10/2022 – 06/2026",
        description: "Graduation grade: Very good. Graduation project: Horas."
    }
];
