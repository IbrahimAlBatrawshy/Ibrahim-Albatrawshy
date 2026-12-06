import { FaGithub, FaLinkedin, FaEnvelope, FaCss3Alt, FaReact, FaNodeJs, FaHtml5, FaJava } from 'react-icons/fa';
import { SiTailwindcss, SiFlutter, SiDart, SiFirebase, SiJavascript, SiGit, SiPostman, SiTypescript, SiNextdotjs, SiAndroid, SiFigma, SiFastapi, SiPython, SiCplusplus } from 'react-icons/si';

import imgHiddenTres from './assets/Hidden tres.png';
import imgGradProject from './assets/Horas.png';
import imgMovieApp from './assets/escanorhub.png';
import imgEducationApp from './assets/learning.png';
import imgAsl from './assets/asl.png';
import imgIsupply from './assets/pro1.png';
import imgDarAlNukhbah from './assets/1.png';

export const personalInfo = {
    name: "Ibrahim Al-Batrawshy",
    role: "Software Engineer | Flutter & React",
    tagline: "I build mobile apps with Flutter and websites with React. My work includes online shops, learning apps, and an exam proctoring tool.",
    about: "I'm a junior software engineer with training in React at ITI and Flutter at DEPI. I've worked on responsive interfaces, Firebase sign-in, and apps that keep their state between sessions.",
    socials: [
        { label: "LinkedIn", icon: FaLinkedin, url: "https://www.linkedin.com/in/ibrahimalbatrawshy/" },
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
        id: 7,
        title: "Dar Al-Nukhbah Perfumes",
        description: "An Arabic storefront for browsing perfumes, oud, and musk. The catalog and product pages adapt to desktop and mobile screens.",
        tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
        category: "Front and Backend (Full Stack)",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/Dar-Al-Nukhbah",
        liveUrl: "https://dar-al-nukhbah.vercel.app/",
        image: imgDarAlNukhbah
    },
    {
        id: 1,
        title: "ASL Brand E-Commerce",
        description: "A clothing store with product variants, a checkout form validated with Zod, and orders recorded in Google Sheets.",
        tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Zod", "Google APIs"],
        category: "Front and Backend (Full Stack)",
        githubUrl: "https://github.com/IbrahimAlBatrawshy",
        liveUrl: "https://www.assl.store/",
        image: imgAsl
    },
    {
        id: 2,
        title: "Horas – AI Exam Proctoring System",
        description: "My graduation project uses live webcam monitoring during online exams. It has separate dashboards for students, examiners, and admins, and uses Gemini to parse exams.",
        tags: ["React 18", "Vite", "Tailwind CSS", "FastAPI", "WebSockets", "Gemini API"],
        category: "Front and Backend (Full Stack)",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/Horas",
        liveUrl: "#",
        image: imgGradProject
    },
    {
        id: 3,
        title: "Movie Explorer App",
        description: "A React app for browsing movies from TMDB and saving titles to Favorites or Watch Later.",
        tags: ["React 19", "Vite", "TMDB API", "React Router v7", "Bootstrap 5"],
        category: "Front and Backend (Full Stack)",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/MoiveusingReactITI",
        liveUrl: "#",
        image: imgMovieApp
    },
    {
        id: 4,
        title: "HiddenTreasures – DEPI",
        description: "A Flutter app for finding places and getting directions with Google Maps. It uses Firebase for sign-in and HydratedBloc to keep app state between sessions.",
        tags: ["Flutter", "Firebase", "BLoC", "HydratedBloc", "Google Maps API"],
        category: "Flutter",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/Hidden-Treasures",
        liveUrl: "#",
        image: imgHiddenTres
    },
    {
        id: 5,
        title: "Online Education App",
        description: "A Flutter learning app with PocketBase sign-in and course content that syncs in real time.",
        tags: ["Flutter", "Dart", "PocketBase", "Mobile", "Education"],
        category: "Flutter",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/Education-App",
        liveUrl: "#",
        image: imgEducationApp
    },
    {
        id: 6,
        title: "ISUPPLY – E-Commerce Mobile App",
        description: "A Flutter shopping app for Android and iOS that uses a REST API to load products and manage orders.",
        tags: ["Flutter", "Dart", "REST APIs", "Mobile", "B2B"],
        category: "Flutter",
        githubUrl: "https://github.com/IbrahimAlBatrawshy/ISUPPLY",
        liveUrl: "#",
        image: imgIsupply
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
