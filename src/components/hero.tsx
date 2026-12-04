"use client";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/data/translations";
import { DiscordIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/SocialIcons";

const SOCIALS = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/alexis-tirant-386409293/", Icon: LinkedInIcon },
    { label: "GitHub", href: "https://github.com/DevShaD0ow", Icon: GitHubIcon },
    { label: "Instagram", href: "https://www.instagram.com/alexiis.trn/", Icon: InstagramIcon },
    { label: "Discord", href: "https://discord.gg/53S4qPDb38", Icon: DiscordIcon },
];

// Étoiles pseudo-aléatoires mais déterministes (identiques côté serveur et client)
const STARS = Array.from({ length: 70 }, (_, i) => {
    const seed = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
    const round = (n: number) => Math.round(n * 100) / 100;
    return { x: round(seed(1) * 100), y: round(seed(2) * 70), size: round(1 + seed(3) * 1.6), opacity: round(0.25 + seed(4) * 0.6) };
});

export default function Hero() {
    const { isEnglish } = useLanguage();
    const t = translations[isEnglish ? "en" : "fr"];

    return (
        <section
            id="accueil"
            aria-labelledby="hero-title"
            className="on-dark relative isolate min-h-[max(640px,100dvh)] overflow-hidden bg-[#05080F] text-[#F4F5F7]"
        >
            {/* Ciel : dégradé + nébuleuses + étoiles */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20"
                style={{
                    background:
                        "radial-gradient(circle at 20% 75%, rgba(122,92,255,.22), transparent 45%), radial-gradient(circle at 78% 35%, rgba(47,107,255,.32), transparent 50%), linear-gradient(to bottom, #04070F, #0A1530 70%, #132A52)",
                }}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10">
                {STARS.map((s, i) => (
                    <span
                        key={i}
                        className="absolute rounded-full bg-white"
                        style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, opacity: s.opacity }}
                    />
                ))}
            </div>

            {/* Planète : halo + anneau derrière le portrait */}
            <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="absolute -right-[18vw] top-[8%] -z-10 aspect-square w-[min(90vw,780px)] rounded-full"
                style={{ background: "radial-gradient(circle, rgba(109,178,255,.5) 0%, rgba(109,178,255,.16) 55%, transparent 70%)" }}
            >
                <div className="absolute inset-[22%] rounded-full border border-[#7FB0FF]/40" />
                <div className="absolute left-[-6%] right-[-6%] top-1/2 h-[18%] -translate-y-1/2 -rotate-[16deg] rounded-[50%] border-2 border-[#BCD6FF]/50" />
            </motion.div>

            {/* Portrait (masqué sous 970px) */}
            <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="pointer-events-none absolute bottom-0 right-0 hidden h-[85%] w-full items-end justify-end min-[970px]:flex"
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/Portfolio/assets/images/ui/photoAlexis.png"
                    alt=""
                    className="block h-full w-auto max-w-none object-contain object-bottom"
                />
            </motion.div>

            {/* Voile sombre sous le texte */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-[5]"
                style={{ background: "linear-gradient(to top, rgba(5,8,13,.97) 0%, rgba(5,8,13,.8) 28%, rgba(5,8,13,.3) 55%, transparent 76%), linear-gradient(to bottom, rgba(5,8,13,.55), transparent 22%)" }}
            />

            <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1440px] flex-col gap-6 px-4 pb-10 md:px-[max(24px,4.5vw)] md:pb-14">
                <motion.h1
                    id="hero-title"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="display title-xl max-w-3xl"
                >
                    <span className="block">Alexis Tirant.</span>
                    <span
                        className="block bg-clip-text text-transparent"
                        style={{ backgroundImage: "linear-gradient(90deg, #8FB4FF, #5C8DFF 60%, #A98BFF)" }}
                    >
                        {t.hero.jobTitle}.
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="flex max-w-2xl flex-col gap-6"
                >
                    <p className="text-lg text-[#C9D6EE] text-balance">{t.hero.jobDesc}</p>

                    <div className="flex flex-wrap items-center gap-3">
                        <a className="btn btn--solid" href="#projets">{isEnglish ? "See my projects" : "Voir mes projets"}</a>
                        <a className="btn btn--outline" href="/Portfolio/assets/CV_Alexis_Tirant.pdf" target="_blank" rel="noopener noreferrer">
                            {isEnglish ? "Download CV" : "Télécharger le CV"}
                        </a>
                        <div className="flex gap-2 sm:ml-2">
                            {SOCIALS.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/20 transition-colors hover:bg-white/10"
                                >
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
