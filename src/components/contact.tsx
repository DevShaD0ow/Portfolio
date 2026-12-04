"use client";
import { motion } from "framer-motion";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL = "alexistirant76@gmail.com";

export default function ContactSection() {
    const { isEnglish } = useLanguage();

    const links = [
        { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/alexis-tirant-386409293/" },
        { icon: Github, label: "GitHub", href: "https://github.com/DevShaD0ow" },
        { icon: FileText, label: isEnglish ? "Download CV" : "Télécharger le CV", href: "/Portfolio/assets/CV_Alexis_Tirant.pdf" },
    ];

    return (
        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-[1240px] px-4 pb-[clamp(64px,7vw,96px)] md:px-[4vw]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap items-center justify-between gap-7 rounded-[clamp(24px,3vw,40px)] bg-soft p-[clamp(28px,5vw,64px)] md:gap-12"
            >
                <div className="flex flex-[1_1_380px] flex-col gap-3.5">
                    <h2 id="contact-title" className="display title-l">{isEnglish ? "Get in touch." : "Écrivez-moi."}</h2>
                    <p className="text-mute">
                        {isEnglish
                            ? "Have a project in mind, an internship offer, or just want to chat? I read every message."
                            : "Un projet en tête, une offre de stage, ou simplement envie d'échanger ? Je lis tous les messages."}
                    </p>
                    <a href={`mailto:${EMAIL}`} className="display break-all text-[clamp(1.25rem,2.6vw,1.875rem)] tracking-[-0.03em] hover:underline hover:decoration-2 hover:underline-offset-4">
                        {EMAIL}
                    </a>
                </div>
                <div className="flex flex-wrap gap-3">
                    <a className="btn btn--solid" href={`mailto:${EMAIL}`}>
                        <Mail size={18} aria-hidden="true" /> {isEnglish ? "Write to me" : "M'écrire"}
                    </a>
                    {links.map(({ icon: Icon, label, href }) => (
                        <a key={label} className="btn btn--outline" href={href} target="_blank" rel="noopener noreferrer">
                            <Icon size={18} aria-hidden="true" /> {label}
                        </a>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
