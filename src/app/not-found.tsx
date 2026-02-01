"use client";

import Link from "next/link";

export default function NotFound() {
    return (
        <div className="h-screen w-full bg-black flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
            {/* CRT Scanline Effect */}
            <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden h-full w-full bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#000_3px)] opacity-10" />

            <h1 className="text-[12rem] font-black text-transparent bg-clip-text bg-zinc-800 relative z-10 selection:bg-neon selection:text-black">
                404
            </h1>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <p className="text-neon font-mono tracking-widest text-lg mb-2">SYSTEM ERROR: COORDINATES NOT FOUND</p>
                <h2 className="text-4xl text-white font-bold uppercase mb-8">SIGNAL LOST</h2>

                <Link href="/" className="inline-block px-8 py-3 bg-neon text-black font-bold uppercase tracking-widest hover:bg-white transition-colors skew-x-[-12deg]">
                    <span className="block skew-x-[12deg]">Return to Base</span>
                </Link>
            </div>
        </div>
    );
}
