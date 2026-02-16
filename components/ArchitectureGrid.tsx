"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Database, Layout } from "lucide-react";

export default function ArchitectureGrid() {
    const metrics = [
        { icon: Zap, label: "Core Speed", value: "3.2GHZ", color: "#FF4500" },
        { icon: Shield, label: "Encryption", value: "AES-256", color: "#FACC15" },
        { icon: Database, label: "Nodes", value: "12,402", color: "#10B981" },
        { icon: Layout, label: "Frontend", value: "REACT/NXT", color: "#06B6D4" },
    ];

    return (
        <section className="bg-black border-t-2 border-white p-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                {metrics.map((m, i) => (
                    <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="border-2 border-white p-6 relative group hover:bg-white/5 transition-colors"
                    >
                        <div
                            className="absolute top-0 right-0 w-8 h-8 border-l-2 border-b-2 border-white flex items-center justify-center font-bold text-[10px]"
                            style={{ color: m.color }}
                        >
                            0{i + 1}
                        </div>

                        <m.icon className="w-8 h-8 mb-6" style={{ color: m.color }} />

                        <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 mb-2">
                            {m.label}
                        </h3>
                        <p className="text-3xl font-black uppercase">
                            {m.value}
                        </p>

                        <div className="mt-8 flex gap-1">
                            {[...Array(8)].map((_, j) => (
                                <div
                                    key={j}
                                    className="w-full h-1 bg-white/10 group-hover:bg-[#FF4500] transition-colors"
                                    style={{ transitionDelay: `${j * 50}ms` }}
                                />
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
