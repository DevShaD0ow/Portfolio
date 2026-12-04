"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, X, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export type SelectedProject = {
    title: string;
    description: string;
    image: string;
    video: string;
    github: string;
    tags: string[];
};

type PopUPProps = {
    selectedProject: SelectedProject | null;
    setSelectedProject: (project: SelectedProject | null) => void;
};

const isGitHubLink = (url: string) => url.includes("github.com");

export default function PopUP({ selectedProject, setSelectedProject }: PopUPProps) {
    const { isEnglish } = useLanguage();
    const labels = {
        focus: isEnglish ? "Project focus" : "Projet à la une",
        goals: isEnglish ? "About the project" : "À propos du projet",
        github: isEnglish ? "View on GitHub" : "Voir sur GitHub",
        site: isEnglish ? "Visit the site" : "Voir le site",
        close: isEnglish ? "Close" : "Fermer",
        technologies: "Technologies",
    };

    // Échap pour fermer + blocage du scroll de la page derrière la modale
    useEffect(() => {
        if (!selectedProject) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedProject(null);
        };
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedProject, setSelectedProject]);

    return (
        <AnimatePresence>
            {selectedProject && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10" role="dialog" aria-modal="true" aria-label={selectedProject.title}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                        className="absolute inset-0 bg-black/70 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.94, y: 20 }}
                        transition={{ duration: 0.35, ease: [0.22, 0.8, 0.2, 1] }}
                        className="relative max-h-full w-full max-w-5xl overflow-y-auto rounded-[clamp(24px,3vw,40px)] bg-bg text-ink shadow-2xl"
                    >
                        <button
                            onClick={() => setSelectedProject(null)}
                            aria-label={labels.close}
                            className="absolute right-5 top-5 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
                        >
                            <X size={22} />
                        </button>

                        <div className="on-dark relative h-[36vh] w-full md:h-[44vh]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={selectedProject.image} alt="" className="h-full w-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                            <div className="absolute bottom-6 left-6 text-white md:bottom-8 md:left-10">
                                <p className="mb-2 text-sm font-semibold text-[#9CC4FF]">{labels.focus}</p>
                                <h2 className="display title-xl">{selectedProject.title}</h2>
                            </div>
                        </div>

                        <div className="grid gap-10 p-6 md:grid-cols-2 md:items-center md:gap-12 md:p-12">
                            <div className="space-y-6">
                                <h3 className="display title-m">{labels.goals}</h3>
                                <p className="text-lg leading-relaxed text-mute">{selectedProject.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    <span className="sr-only">{labels.technologies}</span>
                                    {selectedProject.tags.map((tag) => (
                                        <span key={tag} className="rounded-full bg-soft px-3 py-1 text-sm font-semibold">{tag}</span>
                                    ))}
                                </div>
                                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn btn--solid">
                                    {isGitHubLink(selectedProject.github)
                                        ? <><Github size={20} aria-hidden="true" /> {labels.github}</>
                                        : <><Globe size={20} aria-hidden="true" /> {labels.site}</>}
                                </a>
                            </div>
                            <div className="aspect-video overflow-hidden rounded-3xl bg-soft">
                                <video src={selectedProject.video} autoPlay loop muted playsInline className="h-full w-full object-cover" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
