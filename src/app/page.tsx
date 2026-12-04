"use client";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Statement from "@/components/Statement";
import TimelineItem from "@/components/TimelineItem";
import SkillsTabs from "@/components/SkillsTabs";
import ProjectPanels from "@/components/ProjectPanels";
import ContactSection from "@/components/contact";
import Footer from "@/components/Footer";
import PopUP, { type SelectedProject } from "@/components/popUP";

import { translations, projectsMedia } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const SECTION = "mx-auto max-w-[1240px] px-4 md:px-[4vw] pb-[clamp(64px,7vw,96px)]";

export default function Home() {
  const { isEnglish } = useLanguage();
  const t = translations[isEnglish ? "en" : "fr"];
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isEducation = (institution: string) => /uqac|lycée|iut/i.test(institution);
  const educationItems = t.timeline.filter((item) => isEducation(item.institution));
  const experienceItems = t.timeline.filter((item) => !isEducation(item.institution));

  const projects: SelectedProject[] = t.projects.flatMap((text, index) => {
    const media = projectsMedia[index];
    return media ? [{ ...text, ...media }] : [];
  });

  return (
    <main className="min-h-screen overflow-x-clip">
      <Nav />
      <Hero />

      <Statement text={t.intro} />

      {/* --- PARCOURS --- */}
      <section id="parcours" aria-labelledby="parcours-title" className={SECTION}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
          <h2 id="parcours-title" className="display title-l md:sticky md:top-32 md:self-start">
            <span className="block">{isEnglish ? "My" : "Mon"}</span>
            <span className="block text-grey">{isEnglish ? "journey." : "parcours."}</span>
          </h2>
          <div className="space-y-14">
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-mute">{isEnglish ? "Experience" : "Expérience"}</h3>
              {experienceItems.map((item) => <TimelineItem key={`exp-${item.title}`} {...item} />)}
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-mute">{isEnglish ? "Education" : "Formation"}</h3>
              {educationItems.map((item) => <TimelineItem key={`edu-${item.title}`} {...item} />)}
            </div>
          </div>
        </div>
      </section>

      {/* --- COMPÉTENCES --- */}
      <section id="competences" aria-labelledby="skills-title" className={SECTION}>
        <h2 id="skills-title" className="display title-l mb-[clamp(28px,4vw,48px)]">
          {isEnglish ? "My tech stack." : "Mes compétences."}
        </h2>
        <SkillsTabs isEnglish={isEnglish} />
      </section>

      {/* --- PROJETS --- */}
      <section id="projets" aria-labelledby="projects-title" className="pb-[clamp(64px,7vw,96px)]">
        <div className="mx-auto max-w-[1440px] px-4 md:px-[max(16px,4vw)]">
          <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-4">
            <h2 id="projects-title" className="display title-l">{t.titles.projects}.</h2>
            <p className="max-w-[440px] text-mute">
              {isEnglish
                ? "Click a project for the details. Scroll the strip to see more."
                : "Cliquez sur un projet pour les détails. Faites défiler la bande pour en voir plus."}
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-[1440px] px-4 md:px-[max(16px,4vw)]">
          <ProjectPanels
            projects={projects}
            cta={isEnglish ? "View project" : "Voir le projet"}
            moreLabel={isEnglish ? "More projects" : "Autres projets"}
            onOpen={setSelectedProject}
          />
        </div>
      </section>

      <ContactSection />
      <Footer />

      <PopUP selectedProject={selectedProject} setSelectedProject={setSelectedProject} />
    </main>
  );
}
