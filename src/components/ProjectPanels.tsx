"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import type { SelectedProject } from "@/components/popUP";

type PanelProps = {
    project: SelectedProject;
    isActive: boolean;
    cta: string;
    onActivate: () => void;
    onOpen: () => void;
};

const Panel = ({ project, isActive, cta, onActivate, onOpen }: PanelProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    // La vidéo ne se charge et ne joue que sur le panneau ouvert
    const syncVideo = (active: boolean) => {
        const video = videoRef.current;
        if (!video) return;
        if (active) video.play().catch(() => {});
        else {
            video.pause();
            video.currentTime = 0;
        }
    };

    return (
        <div
            role="button"
            tabIndex={0}
            aria-label={project.title}
            className={`panel on-dark ${isActive ? "is-active is-playing" : ""}`}
            onMouseEnter={() => { onActivate(); syncVideo(true); }}
            onMouseLeave={() => syncVideo(false)}
            onFocus={() => { onActivate(); syncVideo(true); }}
            onBlur={() => syncVideo(false)}
            onClick={onOpen}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpen();
                }
            }}
        >
            <div className="panel__bg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image} alt="" loading="lazy" />
                <video ref={videoRef} src={project.video} muted loop playsInline preload="none" aria-hidden="true" />
            </div>
            <div className="panel__content">
                <h3 className="display panel__name">{project.title}</h3>
                <div className="panel__info">
                    <p className="line-clamp-3">{project.description}</p>
                    <div className="panel__tags">
                        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <span className="btn btn--solid self-start" style={{ minHeight: 46 }}>
                        {cta} <ArrowRight size={16} aria-hidden="true" />
                    </span>
                </div>
            </div>
        </div>
    );
};

type RowProps = { projects: SelectedProject[]; cta: string; onOpen: (p: SelectedProject) => void };

// Une rangée de panneaux : celui survolé s'élargit, les autres se resserrent
const PanelRow = ({ projects, cta, onOpen }: RowProps) => {
    const [active, setActive] = useState<number | null>(null);
    return (
        <div className={`panels ${active !== null ? "has-active" : ""}`} onMouseLeave={() => setActive(null)}>
            {projects.map((project, i) => (
                <Panel
                    key={project.title}
                    project={project}
                    isActive={active === i}
                    cta={cta}
                    onActivate={() => setActive(i)}
                    onOpen={() => onOpen(project)}
                />
            ))}
        </div>
    );
};

const FEATURED_COUNT = 3;
const COPIES = 3;

type StripProps = { projects: SelectedProject[]; label: string; onOpen: (p: SelectedProject) => void };

// Bande horizontale infinie : la molette la fait défiler, après le dernier on revient au premier.
// Le contenu est répété 3 fois ; on garde le défilement dans la copie du milieu.
const ProjectStrip = ({ projects, label, onOpen }: StripProps) => {
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        const setWidth = () => el.scrollWidth / COPIES;

        const normalize = () => {
            const w = setWidth();
            if (el.scrollLeft >= 2 * w) el.scrollLeft -= w;
            else if (el.scrollLeft < w) el.scrollLeft += w;
        };
        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            el.scrollLeft += e.deltaY + e.deltaX;
        };

        el.scrollLeft = setWidth();
        el.addEventListener("scroll", normalize, { passive: true });
        el.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("resize", normalize);
        return () => {
            el.removeEventListener("scroll", normalize);
            el.removeEventListener("wheel", onWheel);
            window.removeEventListener("resize", normalize);
        };
    }, []);

    return (
        <div className="mt-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-mute">{label}</p>
            <div
                ref={trackRef}
                className="flex overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {Array.from({ length: COPIES }, (_, copy) =>
                    projects.map((project) => (
                        <button
                            key={`${copy}-${project.title}`}
                            type="button"
                            onClick={() => onOpen(project)}
                            tabIndex={copy === 1 ? 0 : -1}
                            aria-hidden={copy === 1 ? undefined : true}
                            aria-label={project.title}
                            className="on-dark group relative mr-3 h-[140px] w-[240px] shrink-0 overflow-hidden rounded-2xl bg-[#0c0f16] text-left text-white"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={project.image}
                                alt=""
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover brightness-75 transition duration-500 group-hover:scale-105 group-hover:brightness-90"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-3.5">
                                <h4 className="display text-base leading-tight">{project.title}</h4>
                                <p className="mt-1 truncate text-xs text-white/70">{project.tags.join(" · ")}</p>
                            </div>
                        </button>
                    )),
                )}
            </div>
        </div>
    );
};

type ProjectPanelsProps = RowProps & { moreLabel: string };

export default function ProjectPanels({ projects, cta, onOpen, moreLabel }: ProjectPanelsProps) {
    const featured = projects.slice(0, FEATURED_COUNT);
    const others = projects.slice(FEATURED_COUNT);

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <PanelRow projects={featured} cta={cta} onOpen={onOpen} />
            {others.length > 0 && <ProjectStrip projects={others} label={moreLabel} onOpen={onOpen} />}
        </motion.div>
    );
}
