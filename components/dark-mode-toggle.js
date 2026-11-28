'use client';

import { useTheme } from './theme-provider';

export default function DarkModeToggle() {
    const { darkMode, toggleDarkMode } = useTheme();

    return (
        <button
            onClick={toggleDarkMode}
            className="dark-mode-toggle"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {darkMode ? 'Light' : 'Dark'}
        </button>
    );
}