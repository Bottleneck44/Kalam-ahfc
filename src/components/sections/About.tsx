"use client";
import { motion } from "framer-motion";
import Marquee from "@/components/sections/Marquee";
import Gallery from "@/components/sections/Gallery";

export default function About() {
    return (
        <section id="about" className="relative pt-16 pb-16 bg-transparent">
            {/* Integrating Marquee and Gallery */}
            <Marquee />
            <div className="mt-20">
                <Gallery />
            </div>
        </section>
    );
}
