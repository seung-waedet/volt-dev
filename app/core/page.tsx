"use client";

import { motion } from "framer-motion";
import IndustrialNav from "@/components/IndustrialNav";

export default function CorePage() {
    return (
        <main className="min-h-screen bg-black text-white p-8">
            <IndustrialNav />
            <div className="max-w-7xl mx-auto mt-12 grid-bg p-12 border-2 border-white">
                <div className="flex justify-between items-end mb-12">
                    <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">
                        Core <br /> Status
                    </h1>
                    <div className="text-[10px] font-bold text-[#FF4500] uppercase tracking-widest">
                        // Load: 12.4% // Node: Active
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    {[
                        { label: "CPU_UTIL", value: "4.2%", bar: 42 },
                        { label: "MEM_HEAPS", value: "2.8GB", bar: 28 },
                        { label: "DISK_ALLOC", value: "84%", bar: 84 }
                    ].map((m, i) => (
                        <div key={i} className="border-2 border-white p-6 bg-black">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-4 text-white/40">{m.label}</h3>
                            <p className="text-4xl font-black mb-6">{m.value}</p>
                            <div className="w-full h-4 border border-white p-1">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${m.bar}%` }}
                                    className="h-full bg-[#FF4500]"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-2 border-white p-8 font-mono text-xs overflow-hidden h-[300px]">
                    <div className="text-[#FF4500] mb-4 uppercase font-bold">[!] System Logs - Core_Sync</div>
                    {[...Array(12)].map((_, i) => (
                        <div key={i} className="mb-1 text-white/60">
                            [{new Date().toLocaleTimeString()}] core_kernel: established link node_0{i} (0x{Math.random().toString(16).slice(2, 8)})
                        </div>
                    ))}
                    <motion.div
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.5 }}
                        className="inline-block w-2 h-4 bg-[#FF4500]"
                    />
                </div>
            </div>
        </main>
    );
}
