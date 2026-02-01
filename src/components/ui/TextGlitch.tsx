"use client";

import { useEffect, useRef } from "react";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";

export default function TextGlitch({ text, className }: { text: string, className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    let interval: NodeJS.Timeout;

    useEffect(() => {
        const target = ref.current;
        if (!target) return;

        const originalText = text;

        const handleMouseOver = () => {
            let iteration = 0;
            clearInterval(interval);

            interval = setInterval(() => {
                target.innerText = originalText
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");

                if (iteration >= originalText.length) {
                    clearInterval(interval);
                }

                iteration += 1 / 3;
            }, 30);
        };

        target.addEventListener("mouseover", handleMouseOver);
        return () => {
            target.removeEventListener("mouseover", handleMouseOver);
            clearInterval(interval);
        };
    }, [text]);

    return <span ref={ref} className={className}>{text}</span>;
}
