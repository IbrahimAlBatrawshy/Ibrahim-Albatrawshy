import { useEffect, useState } from 'react';
import { HiMoon, HiSun } from 'react-icons/hi2';

export default function ThemeToggle() {
    const [preference, setPreference] = useState(() => document.documentElement.dataset.themePreference);
    const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
    const theme = preference ?? (systemDark ? 'dark' : 'light');
    const isDark = theme === 'dark';
    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

    useEffect(() => {
        const media = matchMedia('(prefers-color-scheme: dark)');
        const updateSystemTheme = () => setSystemDark(media.matches);
        media.addEventListener('change', updateSystemTheme);
        updateSystemTheme();
        return () => media.removeEventListener('change', updateSystemTheme);
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        root.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).backgroundColor;
    }, [theme]);

    function toggleTheme() {
        const nextTheme = isDark ? 'light' : 'dark';
        setPreference(nextTheme);
        try {
            localStorage.setItem('portfolio-theme', nextTheme);
        } catch {
            // The toggle still works for this visit when storage is unavailable.
        }
    }

    return (
        <button className="theme-toggle" type="button" aria-label={label} title={label} onClick={toggleTheme}>
            {isDark ? <HiSun aria-hidden="true" /> : <HiMoon aria-hidden="true" />}
        </button>
    );
}
