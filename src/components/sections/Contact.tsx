"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-32 relative text-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-neon text-xl font-bold tracking-widest uppercase mb-4">Transmission</h2>
                        <h3 className="text-5xl md:text-6xl font-bold uppercase mb-8">Initiate Contact</h3>
                        <p className="text-gray-400 mb-12 max-w-md">
                            Ready to ascend? Drop a signal. Our heavy ops team is standing by to brief you on your deployment.
                        </p>

                        <div className="space-y-8">
                            <a
                                href="https://www.google.com/maps/place/KALAM+AHFC+(ATHLETIC+HEALTH+AND+FITNESS+CENTER)+%E0%AE%95%E0%AE%B3%E0%AE%AE%E0%AF%8D+%E0%AE%A4%E0%AE%9F%E0%AE%95%E0%AE%B3+%E0%AE%86%E0%AE%B0%E0%AF%8B%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%BF%E0%AE%AF%E0%AE%AE%E0%AF%8D+%E0%AE%AE%E0%AE%B1%E0%AF%8D%E0%AE%B1%E0%AF%81%E0%AE%AE%E0%AF%8D+%E0%AE%89%E0%AE%9F%E0%AE%B1%E0%AF%8D%E0%AE%AA%E0%AE%AF%E0%AE%BF%E0%AE%B1%E0%AF%8D%E0%AE%9A%E0%AE%BF+%E0%AE%AE%E0%AF%88%E0%AE%AF%E0%AE%AE%E0%AF%8D/@12.2357953,79.0711555,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICHn8inggE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAHVAweo-6C56k6KE21VhO4iGU9MDRlVFHPzbhKI9NgU_5XY1yI-5tqaKbjon54w5HhuzIRoWYKdyRIgkMWRim9Vzh9_wuVt6xmIyHKGx_CtiW3jkIHCVpszzjYU5i5LZuT0POhQBtktd%3Dw203-h152-k-no!7i4032!8i3024!4m7!3m6!1s0x3bacc1003c0846c7:0x628fafd27e3dc8d4!8m2!3d12.2357122!4d79.0714287!10e5!16s%2Fg%2F11v_5ptl3v!17m2!4m1!1e3!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoKLDEwMDc5MjA2OUgBUAM%3D"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-6 group cursor-pointer"
                            >
                                <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 flex items-center justify-center group-hover:border-neon transition-colors">
                                    <MapPin className="text-neon" size={28} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold uppercase text-white group-hover:text-neon transition-colors">Base Coordinates</h4>
                                    <p className="text-gray-400">111, Chinnakadai Street, Sengunthar Complex, Tiruvannamalai</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 flex items-center justify-center group-hover:border-neon transition-colors">
                                    <Phone className="text-neon" size={28} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold uppercase text-white">Comms Line</h4>
                                    <p className="text-gray-400">+91 94432 07399</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-black/80 backdrop-blur-md p-8 md:p-12 border border-zinc-800 shadow-[0_0_50px_-20px_rgba(0,0,0,0.5)]"
                    >
                        <form className="flex flex-col gap-6">
                            <div>
                                <label className="block text-neon text-xs font-bold tracking-widest uppercase mb-2">Codename</label>
                                <input
                                    type="text"
                                    className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white focus:outline-none focus:border-neon focus:shadow-[0_0_15px_rgba(204,255,0,0.2)] transition-all duration-300 placeholder:text-zinc-700"
                                    placeholder="ENTER NAME"
                                />
                            </div>
                            <div>
                                <label className="block text-neon text-xs font-bold tracking-widest uppercase mb-2">Comms</label>
                                <input
                                    type="email"
                                    className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white focus:outline-none focus:border-neon focus:shadow-[0_0_15px_rgba(204,255,0,0.2)] transition-all duration-300 placeholder:text-zinc-700"
                                    placeholder="ENTER EMAIL"
                                />
                            </div>
                            <div>
                                <label className="block text-neon text-xs font-bold tracking-widest uppercase mb-2">Objective</label>
                                <div className="relative">
                                    <select className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white focus:outline-none focus:border-neon focus:shadow-[0_0_15px_rgba(204,255,0,0.2)] transition-all duration-300 appearance-none cursor-pointer">
                                        <option>General Inquiry</option>
                                        <option>Membership Application</option>
                                        <option>Personal Training</option>
                                        <option>Corporate Access</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neon">
                                        ▼
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-neon text-xs font-bold tracking-widest uppercase mb-2">Briefing</label>
                                <textarea
                                    className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white focus:outline-none focus:border-neon focus:shadow-[0_0_15px_rgba(204,255,0,0.2)] transition-all duration-300 h-32 placeholder:text-zinc-700 resize-none"
                                    placeholder="MESSAGE CONTENT"
                                ></textarea>
                            </div>

                            <button className="relative w-full py-4 bg-neon text-black font-black uppercase tracking-widest hover:bg-white transition-all duration-300 group overflow-hidden">
                                <span className="relative z-10 group-hover:tracking-[0.2em] transition-all duration-300">Send Transmission</span>
                                <div className="absolute inset-0 bg-white translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
