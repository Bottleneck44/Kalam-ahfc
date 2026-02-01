"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const trainers = [
    {
        id: 1,
        name: "Drago 'The Hammer'",
        role: "Strength & Conditioning",
        stats: { strength: 98, speed: 70, stamina: 85, exp: 90 },
        color: "from-red-500 to-orange-600"
    },
    {
        id: 2,
        name: "Viper Chen",
        role: "Muay Thai / Agility",
        stats: { strength: 75, speed: 99, stamina: 92, exp: 88 },
        color: "from-green-500 to-emerald-600"
    },
    {
        id: 3,
        name: "Titan Rex",
        role: "Bodybuilding",
        stats: { strength: 100, speed: 60, stamina: 80, exp: 95 },
        color: "from-blue-500 to-indigo-600"
    },
];

export default function Trainers() {
    const [selectedId, setSelectedId] = useState(1);
    const selectedTrainer = trainers.find(t => t.id === selectedId) || trainers[0];

    return (
        <section id="trainers" className="py-32 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent z-10" />

            <div className="container mx-auto px-4 relative z-20">
                <h2 className="text-center text-neon font-bold tracking-[0.3em] mb-20 text-xl">SELECT YOUR MENTOR</h2>

                <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
                    {/* Character List */}
                    <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible w-full lg:w-auto pb-4 lg:pb-0">
                        {trainers.map((trainer) => (
                            <button
                                key={trainer.id}
                                onClick={() => setSelectedId(trainer.id)}
                                className={clsx(
                                    "relative w-32 h-32 lg:w-64 lg:h-24 flex items-center p-4 border-2 transition-all duration-300 skew-x-[-10deg]",
                                    selectedId === trainer.id
                                        ? "bg-neon border-neon text-black"
                                        : "bg-zinc-900 border-zinc-800 text-gray-500 hover:border-gray-500"
                                )}
                            >
                                <div className="skew-x-[10deg] flex flex-col items-start">
                                    <span className="text-xs font-bold tracking-wider opacity-70">LVL. {trainer.stats.exp}</span>
                                    <span className={clsx("text-lg lg:text-xl font-black uppercase", selectedId === trainer.id ? "text-black" : "text-white")}>
                                        {trainer.name}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Character Display */}
                    <div className="flex-1 w-full max-w-4xl bg-black/50 border border-zinc-800 p-8 rounded-xl relative min-h-[500px] flex md:flex-row flex-col gap-8">
                        {/* Placeholder for Image/Avatar */}
                        <div className="w-full md:w-1/2 bg-zinc-900 rounded-lg flex items-center justify-center relative overflow-hidden group">
                            <div className={`absolute inset-0 bg-gradient-to-t ${selectedTrainer.color} opacity-20 group-hover:opacity-40 transition-opacity`} />
                            <motion.div
                                key={selectedTrainer.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4 }}
                                className="text-9xl text-white/10 font-black uppercase rotate-90 md:rotate-0"
                            >
                                {/* Ideally an image here */}
                                IMG
                            </motion.div>
                            <div className="absolute bottom-4 left-4">
                                <h3 className="text-4xl font-black text-white italic uppercase">{selectedTrainer.name.split("'")[0]}</h3>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="w-full md:w-1/2 flex flex-col justify-center gap-6">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedTrainer.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h3 className="text-3xl font-bold text-neon mb-2 uppercase">{selectedTrainer.role}</h3>
                                    <p className="text-gray-400 mb-8 max-w-sm">Specialized in high-intensity combat conditioning and heavy compound movements.</p>

                                    <div className="space-y-6">
                                        {Object.entries(selectedTrainer.stats).map(([stat, value]) => (
                                            <div key={stat}>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-sm font-bold uppercase text-white">{stat}</span>
                                                    <span className="text-sm font-mono text-neon">{value}/100</span>
                                                </div>
                                                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${value}%` }}
                                                        transition={{ duration: 1, delay: 0.2 }}
                                                        className="h-full bg-neon shadow-[0_0_10px_#ccff00]"
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <button className="mt-8 px-8 py-3 w-full border border-white/20 hover:bg-neon hover:text-black hover:border-neon transition-colors font-bold uppercase tracking-widest">
                                        Book Session
                                    </button>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
