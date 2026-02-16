"use client";

import { motion } from "framer-motion";
import IndustrialNav from "@/components/IndustrialNav";
import { ShieldAlert, Fingerprint, Lock } from "lucide-react";

export default function SecurityPage() {
    return (
        <main className="min-h-screen bg-black text-white p-8">
            <IndustrialNav />
            <div className="max-w-7xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-4 border-2 border-white p-8 bg-black brutalist-shadow">
                    <ShieldAlert className="w-16 h-16 text-[#FF4500] mb-8" />
                    <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Perimeter <br /> Defense</h1>
                    <p className="text-xs font-bold text-white/40 uppercase tracking-widest leading-loose mb-12">
                        Authorization required for deep kernel access. Firewall active on all 12 edge nodes.
                    </p>
                    <button className="btn-brutalist w-full text-sm">Force Sync</button>
                </div>

                <div className="md:col-span-8 space-y-8">
                    <div className="border-2 border-white p-8 grid-bg">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-[10px] font-bold uppercase tracking-[0.5em]">Active Threats</h3>
                            <span className="bg-[#10B981] text-black px-2 text-[8px] font-black uppercase tracking-widest">Safe</span>
                        </div>
                        <div className="space-y-4">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="flex justify-between items-center border-b border-white/10 pb-4">
                                    <div className="flex items-center gap-4">
                                        <Fingerprint className="w-4 h-4 text-white/20" />
                                        <span className="text-[10px] font-mono">auth_request_{i + 102}</span>
                                    </div>
                                    <span className="text-[10px] font-mono text-[#10B981]">OK</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-2 border-white p-8 bg-white text-black">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                            <Lock className="w-4 h-4" /> Encryption Key
                        </h3>
                        <p className="text-xs font-mono break-all opacity-60">
                            {Array(180).fill(0).map(() => "0123456789ABCDEF"[Math.floor(Math.random() * 16)]).join("")}
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
