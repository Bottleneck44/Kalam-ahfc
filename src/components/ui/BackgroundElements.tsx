"use client";
import { motion, useScroll, useTransform } from "framer-motion";

function DumbbellIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className={className}>
            <path d="M6.5 6.5h11M6.5 17.5h11M6.5 6.5v11M17.5 6.5v11M2 12h20" />
        </svg>
    );
}

function PlateIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className={className}>
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
        </svg>
    );
}

export default function BackgroundElements() {
    const { scrollY } = useScroll();
    const rotate = useTransform(scrollY, [0, 5000], [0, 360]);
    const y1 = useTransform(scrollY, [0, 2000], [0, -500]);
    const y2 = useTransform(scrollY, [0, 2000], [0, 500]);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Subtle Grid System */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.03]" />

            {/* Floating Elements */}
            <motion.div
                style={{ y: y1, rotate }}
                className="absolute top-[20%] right-[10%] text-zinc-800 opacity-20"
            >
                <PlateIcon className="w-[400px] h-[400px]" />
            </motion.div>

            <motion.div
                style={{ y: y2, rotate: useTransform(scrollY, [0, 5000], [0, -180]) }}
                className="absolute top-[60%] left-[5%] text-zinc-800 opacity-20"
            >
                <DumbbellIcon className="w-[300px] h-[300px]" />
            </motion.div>

            {/* Decorative Lines */}
            <div className="absolute top-0 left-[15%] w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-800 to-transparent opacity-20" />
            <div className="absolute top-0 right-[15%] w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-800 to-transparent opacity-20" />
        </div>
    );
}
