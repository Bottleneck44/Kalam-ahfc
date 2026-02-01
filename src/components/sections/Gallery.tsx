"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const images = [
    "/assets/image-1.png",
    "/assets/image-2.png",
    "/assets/image-3.png",
    "/assets/image-4.png",
];

export default function Gallery() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 z-10 relative">
                <div className="mb-16 text-center">
                    <h2 className="text-neon text-xl font-bold tracking-widest uppercase mb-2">Visual Confirmation</h2>
                    <h3 className="text-5xl md:text-7xl font-bold uppercase text-white">The Grounds</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
                    {images.map((src, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.8, ease: "easeOut" }}
                            className="relative h-full group overflow-hidden border-x border-zinc-800 hover:border-neon transition-all duration-500"
                        >
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />

                            {/* Cyber Overlay Details */}
                            <div className="absolute top-4 left-4 z-20 opacity-50 group-hover:opacity-100 transition-opacity">
                                <span className="text-[10px] text-neon font-mono tracking-widest">CAM_0{index + 1}</span>
                            </div>
                            <div className="absolute bottom-4 right-4 z-20 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                <div className="flex gap-1">
                                    <div className="w-1 h-1 bg-neon"></div>
                                    <div className="w-1 h-1 bg-neon"></div>
                                    <div className="w-1 h-1 bg-neon"></div>
                                </div>
                            </div>

                            <Image
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
