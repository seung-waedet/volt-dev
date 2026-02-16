"use client";

import { motion } from "framer-motion";
import IndustrialNav from "@/components/IndustrialNav";
import { Activity } from "lucide-react";

export default function PulsePage() {
    const pulseData = [...Array(40)].map(() => Math.random() * 100);

    return (
        <main className="min-h-screen bg-black text-white p-8">
            <IndustrialNav />
            <div className="max-w-7xl mx-auto mt-12 border-2 border-white p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none grid-bg" />

                <div className="flex items-center gap-6 mb-12">
                    <div className="p-4 bg-[#FF4500] text-black">
                        <Activity className="w-12 h-12" />
                    </div>
                    <div>
                        <h1 className="text-6xl font-black uppercase tracking-tighter leading-none">System <br /> Pulse</h1>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mt-2">// HEARTBEAT_MONITOR: ACTIVE</p>
                    </div>
                </div>

                <div className="h-64 border-2 border-white bg-white/5 p-8 flex items-end gap-1 mb-12 relative overflow-hidden">
                    {pulseData.map((val, i) => (
                        <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${val}%` }}
                            transition={{ delay: i * 0.02, duration: 0.5 }}
                            className="bg-[#10B981] w-full"
                        />
                    ))}
                    <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-[#10B981]">
                        STREAMING_UDP_PACKETS...
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="border-2 border-white p-6 bg-black brutalist-shadow">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4">Request Frequency</h3>
                        <p className="text-5xl font-black">1.4k/s</p>
                    </div>
                    <div className="border-2 border-white p-6 bg-black brutalist-shadow">
                        <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4">Latency (P99)</h3>
                        <p className="text-5xl font-black text-[#FF4500]">12ms</p>
                    </div>
                </div>
            </div>
        </main>
    );
}
