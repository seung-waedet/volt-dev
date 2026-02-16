"use client";

import { motion } from "framer-motion";
import { Terminal, Activity, Shield, Cpu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function IndustrialNav() {
    const pathname = usePathname();

    const navItems = [
        { name: "Core", href: "/core", icon: Cpu },
        { name: "Pulse", href: "/pulse", icon: Activity },
        { name: "Security", href: "/security", icon: Shield },
    ];

    return (
        <nav className="border-b-2 border-white bg-black p-4 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <Link href="/" className="bg-white text-black p-1 font-black px-2 tracking-tighter hover:bg-[#FF4500] hover:text-white transition-colors">
                    VOLT.SYS
                </Link>
                <div className="hidden md:flex items-center gap-6 text-[10px] uppercase font-bold tracking-[0.2em] text-white/60">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`transition-colors flex items-center gap-1 ${pathname === item.href ? "text-[#FF4500]" : "hover:text-[#FF4500]"
                                }`}
                        >
                            <item.icon className="w-3 h-3" /> {item.name}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-2 h-2 bg-[#FF4500] animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest group-hover:text-[#FF4500]">System: Online</span>
                </div>
                <button className="border-2 border-white px-4 py-1 text-[10px] font-bold uppercase bg-white text-black hover:bg-[#FF4500] hover:border-[#FF4500] hover:text-white transition-all">
                    Connect Terminal
                </button>
            </div>
        </nav>
    );
}

