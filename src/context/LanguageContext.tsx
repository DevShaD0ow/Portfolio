"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Language = "fr" | "en";

type LanguageContextType = {
    language: Language;
    toggleLanguage: () => void;
    isEnglish: boolean;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>("fr");

    useEffect(() => {
        try {
            const saved = localStorage.getItem("language");
            const initial: Language = saved === "fr" || saved === "en"
                ? saved
                : navigator.language.toLowerCase().startsWith("en") ? "en" : "fr";
            // Différé pour éviter un mismatch d'hydratation avec le rendu statique (fr)
            queueMicrotask(() => setLanguage(initial));
        } catch {
            // localStorage indisponible : on garde le français
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = language;
        try {
            localStorage.setItem("language", language);
        } catch {
            // ignoré
        }
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === "fr" ? "en" : "fr"));
    };

    const isEnglish = language === "en";

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, isEnglish }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
