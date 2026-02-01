"use client";
import { motion } from "framer-motion";

const keywords = ["STRENGTH", "•", "ENDURANCE", "•", "POWER", "•", "DISCIPLINE", "•", "PRECISION", "•"];

export default function Marquee() {
    return (
        <div className="bg-neon py-6 overflow-hidden relative z-30 -rotate-2 scale-105 border-y-8 border-black">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-multiply"></div>
            <motion.div
                className="flex whitespace-nowrap"
                animate={{ x: [0, -1000] }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
                {[...Array(4)].map((_, groupIndex) => (
                    <div key={groupIndex} className="flex items-center">
                        {keywords.map((word, i) => (
                            <span
                                key={`${groupIndex}-${i}`}
                                className={`text-5xl md:text-7xl font-black uppercase italic tracking-tighter px-4 ${word === "•" ? "text-black/30" : "text-black"}`}
                            >
                                {word}
                            </span>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
