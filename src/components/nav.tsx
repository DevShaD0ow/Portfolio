"use client";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_ITEMS = [
    { href: "#accueil", fr: "Accueil", en: "Home" },
    { href: "#parcours", fr: "Parcours", en: "Career" },
    { href: "#competences", fr: "Compétences", en: "Skills" },
    { href: "#contact", fr: "Contact", en: "Contact" },
];

export default function Nav() {
    const { isEnglish, toggleLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [isSolid, setIsSolid] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsSolid(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen]);

    // Transparente sur le hero sombre, floutée après défilement (ou menu ouvert)
    const solid = isSolid || isOpen;

    return (
        <>
            <motion.header
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
                    solid
                        ? "border-line bg-[var(--material)] text-ink backdrop-blur-xl backdrop-saturate-150"
                        : "border-transparent text-[#F4F5F7]"
                }`}
            >
                <div className="grid min-h-[var(--nav-h)] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-[2.5vw]">
                    <ul className="hidden lg:flex flex-wrap items-center gap-x-6 text-sm font-medium">
                        {NAV_ITEMS.slice(1).map((item) => (
                            <li key={item.href}>
                                <a href={item.href} className="inline-flex min-h-11 items-center opacity-80 transition-opacity hover:opacity-100">
                                    {isEnglish ? item.en : item.fr}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a
                        href="#accueil"
                        className="col-start-2 font-display text-xl font-bold tracking-wide"
                        aria-label={isEnglish ? "ShaDOw, home" : "ShaDOw, accueil"}
                    >
                        ShaD<span className="text-blue">O</span>w
                    </a>

                    <div className="col-start-3 flex items-center justify-end gap-1">
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            aria-label={isEnglish ? "Passer en français" : "Switch to English"}
                            className="h-11 rounded-full border border-current/30 px-4 text-xs font-bold tracking-widest transition-colors hover:bg-current/10"
                        >
                            {isEnglish ? "FR" : "EN"}
                        </button>
                        <ThemeToggle />
                        <button
                            type="button"
                            onClick={() => setIsOpen((v) => !v)}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-current/10 lg:hidden"
                            aria-label={isEnglish ? "Toggle menu" : "Ouvrir le menu"}
                            aria-expanded={isOpen}
                            aria-controls="site-menu"
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            <AnimatePresence>
                {isOpen && (
                    <motion.nav
                        id="site-menu"
                        aria-label={isEnglish ? "Main navigation" : "Navigation principale"}
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3, ease: [0.22, 0.8, 0.2, 1] }}
                        className="fixed inset-x-0 top-[var(--nav-h)] z-40 border-b border-line bg-[var(--material)] text-ink backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
                    >
                        <div className="flex flex-col px-4 pb-5 pt-2">
                            {NAV_ITEMS.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex min-h-14 items-center border-b border-line font-display text-2xl font-semibold tracking-tight"
                                >
                                    {isEnglish ? item.en : item.fr}
                                </a>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </>
    );
}
