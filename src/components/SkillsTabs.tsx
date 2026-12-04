"use client";
import { useState } from "react";
import { skillsData } from "@/data/skillsData";

type Category = "game" | "web" | "dev";
type Skill = (typeof skillsData)[number];

const SkillChip = ({ skill }: { skill: Skill }) => {
    const isMono = skill.color.toLowerCase() === "#ffffff";
    const hex = skill.color.replace("#", "");
    const src = "image" in skill && skill.image
        ? skill.image
        : `https://cdn.simpleicons.org/${"slug" in skill ? skill.slug : ""}${isMono ? "" : `/${hex}`}`;

    return (
        <li className="flex items-center gap-3 rounded-2xl bg-bg px-4 py-3 shadow-[0_0_0_1px_var(--line)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" width={28} height={28} loading="lazy" className={`h-7 w-7 object-contain ${isMono ? "mono-icon" : ""}`} />
            <span className="text-[0.9375rem] font-semibold leading-tight">{skill.name}</span>
        </li>
    );
};

// Onglets sur desktop, sections empilées sur mobile
export default function SkillsTabs({ isEnglish }: { isEnglish: boolean }) {
    const tabs: { id: Category; label: string }[] = [
        { id: "game", label: "Game Dev & Engine" },
        { id: "web", label: "Web Stack" },
        { id: "dev", label: isEnglish ? "Software & Tools" : "Logiciels & Outils" },
    ];
    const [active, setActive] = useState<Category>("game");

    const grid = (id: Category) => (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {skillsData.filter((s) => s.category === id).map((skill) => (
                <SkillChip key={skill.name} skill={skill} />
            ))}
        </ul>
    );

    return (
        <>
            <div className="hidden gap-[clamp(32px,5vw,64px)] md:grid md:grid-cols-[1fr_1.15fr] md:items-center">
                <div role="tablist" aria-label={isEnglish ? "Skill categories" : "Catégories de compétences"} className="flex flex-col">
                    {tabs.map((tab, i) => {
                        const selected = tab.id === active;
                        return (
                            <button
                                key={tab.id}
                                role="tab"
                                id={`tab-${tab.id}`}
                                aria-selected={selected}
                                aria-controls={`panel-${tab.id}`}
                                onClick={() => setActive(tab.id)}
                                className={`relative flex min-h-14 items-center border-b border-line pl-[22px] text-left font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold tracking-[-0.025em] transition-colors ${i === 0 ? "border-t" : ""} ${selected ? "text-ink" : "text-grey hover:text-ink"}`}
                            >
                                <span className={`absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-blue transition-transform duration-300 ${selected ? "scale-100" : "scale-0"}`} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>
                <div className="rounded-[clamp(20px,2.4vw,32px)] bg-soft p-6 md:p-8">
                    {tabs.map((tab) => (
                        <div key={tab.id} role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} hidden={tab.id !== active}>
                            {grid(tab.id)}
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-10 md:hidden">
                {tabs.map((tab) => (
                    <div key={tab.id}>
                        <h3 className="display title-m mb-4">{tab.label}</h3>
                        <div className="rounded-3xl bg-soft p-4">{grid(tab.id)}</div>
                    </div>
                ))}
            </div>
        </>
    );
}
