import { AdminLoginForm } from "@/components/admin/admin-login-form";
import Image from "next/image";
import ClubIcon from "@/assets/ClubIcon.png";
import { QrCode, Network, Sparkles, Lock } from "lucide-react";

interface AdminLoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = await searchParams;
  const hasInvalidCredentials = params.error === "invalid_credentials";

  return (
    <main className="min-h-screen bg-black px-4 py-10 text-foreground sm:px-6 flex items-center justify-center">
      {/* Main Container: Explicitly black background, thin gold border, and gold glow */}
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#f5b642]/40 bg-[#0d0d0d] shadow-[0_0_50px_rgba(245,182,66,0.08)] md:grid-cols-[1.1fr_1fr]">
        
        {/* Left Column: Command Center */}
        <section className="relative hidden border-r border-[#222] bg-black p-8 md:flex md:flex-col md:justify-between min-h-[600px]">
          {/* Subtle gold radial background glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(245,182,66,0.05),_transparent_60%)]" />
          
          <div className="relative z-10">
            {/* Header / Brand */}
            <div className="flex items-center gap-3">
              <div className="overflow-hidden rounded-full border border-[#f5b642]/50 bg-[#14110a] p-1.5 flex items-center justify-center">
                <Image
                  src={ClubIcon}
                  alt="Club logo"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-cover rounded-full"
                  priority
                />
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.1em] text-[#f5b642] uppercase flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f5b642] animate-pulse" />
                  GENERATIVE AI COMMUNITY
                </p>
                <p className="text-[10px] text-zinc-500 font-medium">Official Admin & Executive Portal</p>
              </div>
            </div>

            {/* Title */}
            <h1 className="mt-8 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Command Center
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Secure access gateway for Executive 6, Vertical Leads, Coordinators, and Finance Verifiers.
            </p>

            {/* Feature Cards */}
            <div className="mt-8 space-y-4">
              {/* Event Ticket QR Scanner */}
              <div className="flex items-start gap-4 rounded-2xl border border-[#222]/80 bg-[#080808]/90 p-4 transition duration-300 hover:border-[#f5b642]/30 hover:bg-[#111]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#f5b642]/20 bg-[#f5b642]/5 text-[#f5b642]">
                  <QrCode className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Event Ticket QR Scanner</h3>
                  <p className="mt-1 text-xs text-zinc-400">On-spot ticket verification & instant check-in</p>
                </div>
              </div>

              {/* 51-Member Multi-Team Hierarchy */}
              <div className="flex items-start gap-4 rounded-2xl border border-[#222]/80 bg-[#080808]/90 p-4 transition duration-300 hover:border-sky-500/30 hover:bg-[#111]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/5 text-sky-400">
                  <Network className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">51-Member Multi-Team Hierarchy</h3>
                  <p className="mt-1 text-xs text-zinc-400">Dynamic credentials & vertical role management</p>
                </div>
              </div>

              {/* Event Operations & Publishing */}
              <div className="flex items-start gap-4 rounded-2xl border border-[#222]/80 bg-[#080808]/90 p-4 transition duration-300 hover:border-[#f5b642]/30 hover:bg-[#111]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#f5b642]/20 bg-[#f5b642]/5 text-[#f5b642]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Event Operations & Publishing</h3>
                  <p className="mt-1 text-xs text-zinc-400">Direct curation for Panel and Top-6 Execs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Security Strip */}
          <div className="mt-8 flex items-center justify-between border-t border-[#222] pt-4 text-[10px] text-zinc-500">
            <div className="flex items-center gap-1.5 text-emerald-400/80 font-medium">
              <Lock className="h-3.5 w-3.5" />
              <span>AES-256 Auth Encryption</span>
            </div>
            <span className="font-mono tracking-wider">v2026.2</span>
          </div>
        </section>

        {/* Right Column: Dynamic Login / Verification Forms */}
        <section className="p-6 sm:p-10 flex flex-col justify-center min-h-[600px] bg-black">
          <div className="w-full">
            <AdminLoginForm showInitialError={hasInvalidCredentials} />
          </div>
        </section>
        
      </div>
    </main>
  );
}
