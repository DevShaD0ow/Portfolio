"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type WordProps = { word: string; index: number; total: number; progress: MotionValue<number> };

const Word = ({ word, index, total, progress }: WordProps) => {
    const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.2, 1]);
    return (
        <motion.span style={{ opacity }} className="inline-block">
            {word}&nbsp;
        </motion.span>
    );
};

// Phrase qui se « dégrise » mot après mot au défilement
export default function Statement({ text }: { text: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
    const words = text.split(" ");

    return (
        <section aria-label="Intro" className="pb-[clamp(96px,12vw,168px)] pt-[clamp(56px,7vw,88px)]">
            <div className="mx-auto max-w-[1240px] px-4 md:px-[4vw]">
                <p ref={ref} className="display max-w-[1080px] text-[clamp(1.875rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.035em]">
                    {words.map((word, i) => (
                        <Word key={i} word={word} index={i} total={words.length} progress={scrollYProgress} />
                    ))}
                </p>
            </div>
        </section>
    );
}
