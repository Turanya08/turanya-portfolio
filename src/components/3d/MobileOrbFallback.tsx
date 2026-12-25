"use client";

export function MobileOrbFallback({ compact = false }: { compact?: boolean }) {
  const size = compact ? "h-56 w-56" : "h-72 w-72 sm:h-80 sm:w-80";

  return (
    <div
      className={`relative mx-auto flex items-center justify-center ${size}`}
      aria-hidden="true"
    >
      {/* Ambient lime radial bloom */}
      <div
        className="absolute inset-4 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(184,255,59,0.55) 0%, rgba(10,14,10,0) 70%)",
        }}
      />

      {/* Outer orbital ring */}
      <div
        className="animate-orbit-slow absolute inset-0 rounded-full border border-white/20"
        style={{
          transformStyle: "preserve-3d",
          boxShadow: "0 0 32px rgba(184,255,59,0.12)",
        }}
      />

      {/* Inner neon-lime ring */}
      <div
        className="animate-orbit-reverse absolute inset-6 rounded-full border-2 border-[#B8FF3B]/75"
        style={{
          boxShadow: "0 0 24px rgba(184,255,59,0.45)",
        }}
      />

      {/* Core diamond */}
      <div className="animate-pulse-core relative flex h-24 w-24 items-center justify-center rotate-45 rounded-2xl border border-[#B8FF3B]/60 bg-gradient-to-br from-[#1d221c] via-[#090b0d] to-[#050607] shadow-[0_0_55px_rgba(184,255,59,0.3)]">
        <div className="h-9 w-9 rounded-lg bg-[#B8FF3B] shadow-[0_0_32px_rgba(184,255,59,0.85)]" />
      </div>
    </div>
  );
}
