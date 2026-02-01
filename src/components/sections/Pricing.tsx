"use client";
import { Check } from "lucide-react";
import clsx from "clsx";
import { motion } from "framer-motion";

const plans = [
    {
        name: "BPT (BASIC PT)",
        recommended: false,
    },
    {
        name: "DPT (DRILL PT)",
        recommended: true,
    },
    {
        name: "EPT (ELITE PT)",
        recommended: false,
    },
];

export default function Pricing() {
    return (
        <section id="packages" className="py-32 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-20" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-24">
                    <h2 className="text-neon text-xl font-bold tracking-widest uppercase mb-4">Membership Protocols</h2>
                    <h3 className="text-5xl md:text-6xl font-bold uppercase text-white">Pricing</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-center mb-24">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={clsx(
                                "relative p-8 border flex flex-col items-center justify-between gap-8 h-full group transition-all duration-300",
                                plan.recommended
                                    ? "bg-zinc-900 border-neon shadow-[0_0_20px_-5px_#ccff00] scale-105 z-10"
                                    : "bg-black border-zinc-800 hover:border-neon hover:shadow-[0_0_20px_-10px_#ccff00]"
                            )}
                        >
                            {plan.recommended && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon text-black text-xs font-black uppercase tracking-widest py-1 px-4 rounded-full shadow-[0_0_10px_#ccff00]">
                                    Best Value
                                </div>
                            )}

                            <h4 className={clsx(
                                "text-3xl font-black uppercase text-center transition-colors duration-300",
                                plan.recommended ? "text-neon" : "text-white group-hover:text-neon"
                            )}>
                                {plan.name}
                            </h4>

                            <a
                                href="#contact"
                                className="relative w-full py-4 text-center font-bold uppercase tracking-wider bg-zinc-800 text-white group-hover:bg-neon group-hover:text-black transition-all duration-300 clip-path-slant"
                            >
                                Enquire More
                            </a>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Access Options */}
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Gym Access */}
                        <div className="bg-zinc-900/50 border border-white/10 p-8">
                            <h4 className="text-2xl font-black uppercase text-white mb-6 flex items-center gap-3">
                                <span className="w-2 h-2 bg-neon rounded-full" />
                                Gym Access
                            </h4>
                            <ul className="space-y-4">
                                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                                    <span className="text-gray-300">With Cardio Machines</span>
                                    <Check size={16} className="text-neon" />
                                </li>
                                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                                    <span className="text-gray-300">Without Cardio Machines</span>
                                    <Check size={16} className="text-neon" />
                                </li>
                            </ul>
                        </div>

                        {/* Boxing Access */}
                        <div className="bg-zinc-900/50 border border-white/10 p-8">
                            <h4 className="text-2xl font-black uppercase text-white mb-6 flex items-center gap-3">
                                <span className="w-2 h-2 bg-neon rounded-full" />
                                Boxing Area
                            </h4>
                            <ul className="space-y-4">
                                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                                    <span className="text-gray-300">With Trainer</span>
                                    <Check size={16} className="text-neon" />
                                </li>
                                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                                    <span className="text-gray-300">Without Trainer</span>
                                    <Check size={16} className="text-neon" />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
