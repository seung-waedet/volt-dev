import IndustrialNav from "@/components/IndustrialNav";
import TerminalHero from "@/components/TerminalHero";
import ArchitectureGrid from "@/components/ArchitectureGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-[#FF4500] selection:text-white">
      <IndustrialNav />
      <TerminalHero />
      <ArchitectureGrid />

      {/* Brutalist Footer */}
      <footer className="border-t-2 border-white p-12 bg-black flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="font-black text-4xl tracking-tighter">VOLT.SYS</div>
        <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
          <span>// PROTOCOL: ACTIVE</span>
          <span>// REGION: GLOBAL_MESH</span>
          <span>// AUTH: VERIFIED</span>
        </div>
        <div className="text-[10px] font-mono text-white/20">
          © 2026 VOLT INDUSTRIAL SYSTEMS INC. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </main>
  );
}
