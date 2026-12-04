"use client";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

export default function Footer() {
    const { isEnglish } = useLanguage();
    const nav = [
        { href: "#parcours", label: isEnglish ? "Career" : "Parcours" },
        { href: "#competences", label: isEnglish ? "Skills" : "Compétences" },
        { href: "#projets", label: isEnglish ? "Projects" : "Projets" },
        { href: "#contact", label: "Contact" },
    ];

    return (
        <footer className="border-t border-line py-14 text-[0.9063rem]">
            <div className="mx-auto max-w-[1240px] px-4 md:px-[4vw]">
                <div className="flex flex-wrap items-start justify-between gap-5">
                    <div className="flex flex-col gap-3 text-mute">
                        <span className="display text-xl text-ink">ShaD<span className="text-blue">O</span>w</span>
                        <p>{isEnglish ? "Developer portfolio, web & video games." : "Portfolio de développeur, web & jeux vidéo."}</p>
                    </div>
                    <a href="#accueil" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:bg-soft">
                        {isEnglish ? "Back to top" : "Revenir en haut"} <ArrowUp size={15} aria-hidden="true" />
                    </a>
                </div>
                <nav aria-label={isEnglish ? "Site map" : "Plan du site"} className="mt-7 flex flex-wrap gap-x-7">
                    {nav.map((item) => (
                        <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center font-display text-[clamp(1.25rem,1.9vw,1.375rem)] font-semibold tracking-[-0.025em] transition-colors hover:text-mute">
                            {item.label}
                        </a>
                    ))}
                </nav>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-1 border-t border-line pt-5 text-[0.8438rem] text-mute">
                    <small className="mr-auto text-[0.8438rem]">© {new Date().getFullYear()} Alexis Tirant.</small>
                    <a href="https://github.com/DevShaD0ow" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-11 items-center gap-2 hover:text-ink"><GitHubIcon className="h-4 w-4" /> GitHub</a>
                    <a href="https://www.linkedin.com/in/alexis-tirant-386409293/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-11 items-center gap-2 hover:text-ink"><LinkedInIcon className="h-4 w-4" /> LinkedIn</a>
                </div>
            </div>
        </footer>
    );
}
