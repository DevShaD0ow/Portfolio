"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Mode = "light" | "dark";

export default function ThemeToggle() {
    const { isEnglish } = useLanguage();
    const [mode, setMode] = useState<Mode>("dark");

    // Le script du layout a déjà posé data-mode : on le relit une fois monté
    useEffect(() => {
        const current = document.documentElement.dataset.mode === "light" ? "light" : "dark";
        queueMicrotask(() => setMode(current));
    }, []);

    const toggle = () => {
        const next: Mode = mode === "dark" ? "light" : "dark";
        document.documentElement.dataset.mode = next;
        setMode(next);
        try {
            localStorage.setItem("theme", next);
        } catch {
            // ignoré
        }
    };

    const label = mode === "dark"
        ? (isEnglish ? "Switch to light theme" : "Passer au thème clair")
        : (isEnglish ? "Switch to dark theme" : "Passer au thème sombre");

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-current/10 active:scale-90"
        >
            {mode === "dark" ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
        </button>
    );
}
