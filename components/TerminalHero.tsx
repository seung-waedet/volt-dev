"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function TerminalHero() {
    const [bootSequence, setBootSequence] = useState<string[]>([]);

    const lines = [
        "> INITIALIZING VOLT KERNEL v4.0.0",
        "> LOADING NEURAL MAPPING PROTOCOLS...",
        "> ESTABLISHING ENCRYPTED LINK [SUCCESS]",
        "> SYNCING GLOBAL INFRASTRUCTURE...",
        "> ALL SYSTEMS NOMINAL.",
        "> WELCOME TO THE CORE."
    ];

    useEffect(() => {
        let currentLine = 0;
        const interval = setInterval(() => {
            if (currentLine < lines.length) {
                setBootSequence(prev => [...prev, lines[currentLine]]);
                currentLine++;
            } else {
                clearInterval(interval);
            }
        }, 400);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-[80vh] flex flex-col items-center justify-center p-8 grid-bg">
            <div className="relative z-10 w-full max-w-5xl">
                <div className="border-2 border-white bg-black p-1 mb-8 brutalist-shadow overflow-hidden">
                    <div className="bg-white text-black px-4 py-1 flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase">System_Console_v4</span>
                        <div className="flex gap-2">
                            <div className="w-2 h-2 border border-black" />
                            <div className="w-2 h-2 bg-black" />
                        </div>
                    </div>
                    <div className="p-6 font-mono text-sm space-y-2 min-h-[200px]">
                        {bootSequence.map((line, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={line && line.includes("[SUCCESS]") ? "text-[#10B981]" : "text-white/80"}
                            >
                                {line}
                            </motion.div>
                        ))}
                        <motion.div
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.8, repeat: Infinity }}
                            className="inline-block w-2 h-4 bg-[#FF4500] align-middle ml-1"
                        />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-12 items-end justify-between">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="flex-1"
                    >
                        <h1 className="text-7xl md:text-9xl font-black leading-none mb-6">
                            RAW <br />
                            POWER.
                        </h1>
                        <p className="border-l-4 border-[#FF4500] pl-6 text-xl font-medium text-white/60 max-w-lg">
                            The next generation of infrastructure management. No abstractions. Just code and silicon.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.5 }}
                        className="flex flex-col gap-4"
                    >
                        <button className="btn-brutalist text-xl px-12 py-4">
                            Deploy Instance
                        </button>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF4500] text-center">
                            Available in 12 Regions
                        </span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
