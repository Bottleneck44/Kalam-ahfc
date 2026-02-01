"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const amenities = [
    {
        id: "CAM_01",
        title: "The Gym",
        img: "https://images.unsplash.com/photo-1540496905036-5937c10647cc?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: "CAM_02",
        title: "Nutrition",
        img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=2727&auto=format&fit=crop",
    },
    {
        id: "CAM_03",
        title: "Rehab",
        img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2680&auto=format&fit=crop",
    },
    {
        id: "CAM_04",
        title: "Combat",
        img: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop",
    },
    {
        id: "CAM_05",
        title: "Yoga",
        img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=2626&auto=format&fit=crop",
    },
    {
        id: "CAM_06",
        title: "Dance",
        img: "https://images.unsplash.com/photo-1535525153412-5a42439a210d?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: "CAM_07",
        title: "Cafe",
        img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2694&auto=format&fit=crop",
    },
];

export default function Amenities() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

    return (
        <section id="amenities" className="py-24 relative overflow-hidden bg-black" ref={containerRef}>

            {/* Header */}
            <div className="container mx-auto px-4 mb-16 text-center">
                <h2 className="text-neon/80 text-xs font-mono tracking-[0.3em] uppercase mb-4">Visual Confirmation</h2>
                <h3 className="text-6xl md:text-8xl font-black uppercase text-white tracking-tighter">
                    THE GROUNDS
                </h3>
            </div>

            {/* Horizontal Scroll / Grid Container */}
            {/* Using a flex container with potential overflow for a horizontal film-strip vibe, 
                or a strict grid if user pushes for 'exactly like this grid'. 
                The user image shows 4 vertical columns. Let's do a responsive grid. */}

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {amenities.map((item, i) => (
                        <div
                            key={item.id}
                            className={cn(
                                "relative aspect-[9/16] overflow-hidden group border border-white/10 bg-zinc-900 cursor-crosshair",
                                // Last item spans 1 col on XS, 1 col on SM (since 2 cols total: 2/2 is full? No, even number 7 items. 7th item starts new row.)
                                // On 4 col grid: 7 items. 4 top, 3 bottom. 
                                // Let's make it simple: on MD (4 cols), 7th item takes 2 cols to center? Or just keep it.
                                // The user asked for "THE GROUNDS" vertical aesthetic.
                                // Let's strictly use `grid-cols-1` for XS (mobile phones < 640px)
                                "col-span-1",
                                // i === 6 && "md:col-start-2 md:col-span-2" // Just leave it standard for now to be safe or maybe center it 
                            )}
                        >
                            {/* Grayscale filter by default, color on hover */}
                            <Image
                                src={item.img}
                                alt={item.title}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                                className="object-cover grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 transition-all duration-500"
                            />

                            {/* Scanlines Overlay */}
                            <div className="absolute inset-0 bg-[url('/scanlines.png')] opacity-20 pointer-events-none z-10" />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />

                            {/* HUD Elements */}
                            <div className="absolute top-4 left-4 z-20">
                                <span className="text-neon font-mono text-xs tracking-widest bg-black/50 px-2 py-1 backdrop-blur-sm">
                                    {item.id}
                                </span>
                            </div>

                            <div className="absolute top-4 right-4 z-20 flex gap-1">
                                <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse" />
                                <span className="text-white/70 font-mono text-[10px] uppercase">REC</span>
                            </div>

                            {/* Title overlay at bottom */}
                            <div className="absolute bottom-6 left-6 z-20">
                                <h4 className="text-2xl font-bold uppercase text-white tracking-tighter group-hover:text-neon transition-colors">
                                    {item.title}
                                </h4>
                            </div>

                            {/* Corner brackets */}
                            <div className="absolute top-2 left-2 w-4 h-4 border-l border-t border-white/20 z-20" />
                            <div className="absolute top-2 right-2 w-4 h-4 border-r border-t border-white/20 z-20" />
                            <div className="absolute bottom-2 left-2 w-4 h-4 border-l border-b border-white/20 z-20" />
                            <div className="absolute bottom-2 right-2 w-4 h-4 border-r border-b border-white/20 z-20" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
