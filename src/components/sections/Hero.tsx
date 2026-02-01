"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth mouse follow for effect
    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const x = (clientX / innerWidth) - 0.5;
            const y = (clientY / innerHeight) - 0.5;

            setMousePosition({ x, y });
            mouseX.set(x * 100);
            mouseY.set(y * 100);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-zinc-900">

            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 z-10 bg-black/50" /> {/* Dark Overlay for text readability */}
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=3840&auto=format&fit=crop"
                    alt="Luxury Gym Interior"
                    fill
                    priority
                    quality={90}
                    sizes="100vw"
                    className="object-cover object-center"
                />
            </div>

            {/* Main Foreground Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-6 w-full h-full flex flex-col justify-center">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Philosophy Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="px-3 py-1 border border-neon/50 rounded-full bg-black/50 backdrop-blur-md">
                                <span className="text-neon text-xs font-mono tracking-widest uppercase">● Our Philosophy</span>
                            </div>
                        </div>

                        <h3 className="text-5xl md:text-7xl font-bold uppercase text-white leading-[0.9] mb-8">
                            To Get Fit And Strong... <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-white">Live Long</span>
                        </h3>
                        <p className="text-2xl text-neon font-black italic tracking-wide mb-8">
                            "LET'S MEET IN KALAM."
                        </p>
                        <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-xl">
                            KALAM AHFC isn't just a gym. It's a sanctuary for those who refuse to be average. We combine brutalist industrial aesthetics with cutting-edge sports science to create an environment that demands your best.
                        </p>
                    </motion.div>

                    {/* Stats Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative block mt-12 md:mt-0"
                    >
                        <div className="absolute -inset-4 border border-neon/30 rounded-lg skew-y-3 opacity-50" />
                        <div className="bg-black/80 backdrop-blur-xl p-8 border border-white/10 relative z-10 w-full max-w-md ml-auto">
                            <div className="flex justify-between items-end mb-4">
                                <span className="text-6xl font-black text-white">01</span>
                                <span className="text-neon text-sm tracking-widest font-mono">EST. 2024</span>
                            </div>
                            <div className="h-[2px] w-full bg-zinc-800 mb-4" />
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <h4 className="text-neon font-bold uppercase text-sm">Location</h4>
                                    <p className="text-white">Tiruvannamalai</p>
                                </div>
                                <div>
                                    <h4 className="text-neon font-bold uppercase text-sm">Pincode</h4>
                                    <p className="text-white">606601</p>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5">
                                <p className="text-gray-400 text-sm">Multi-disciplinary facility covering Gym, Nutrition, Rehab, Martial Arts, Yoga, Dance, and more in a premium industrial setting.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

            </div>

            {/* Decorative HUD Elements - Simplified */}
            <div className="absolute inset-x-8 bottom-8 z-20 flex justify-between items-end pointer-events-none">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-neon animate-pulse" />
                        <span className="text-white/60 text-[10px] font-mono tracking-widest">SERVER: KALAM-MAIN</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

function CTAButton({ text, primary = false, icon }: { text: string, primary?: boolean, icon?: React.ReactNode }) {
    return (
        <button className={cn(
            "relative group px-8 py-4 overflow-hidden border transition-all duration-300",
            primary ? "bg-neon border-neon text-black" : "bg-transparent border-white/20 text-white hover:border-neon"
        )}>
            <div className={cn(
                "absolute inset-0 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out",
                primary ? "bg-white" : "bg-neon"
            )} />

            <div className="relative z-10 flex items-center gap-3 font-bold uppercase tracking-wider text-sm">
                <span>{text}</span>
                {icon || <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />}
            </div>
        </button>
    );
}
