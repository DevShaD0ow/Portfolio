"use client";
import { motion } from "framer-motion";

type TimelineItemProps = {
    title: string;
    institution: string;
    period: string;
    description: string;
};

export default function TimelineItem({ title, institution, period, description }: TimelineItemProps) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="border-b border-line py-7 first:border-t"
        >
            <p className="mb-2 text-sm text-mute">{period}</p>
            <h4 className="display title-m">{title}</h4>
            <p className="mt-1 text-sm font-semibold text-blue">{institution}</p>
            <p className="mt-3 max-w-[640px] text-mute">{description}</p>
        </motion.article>
    );
}
