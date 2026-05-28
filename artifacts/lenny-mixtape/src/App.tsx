import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useGenerateMixtape } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";
import { PlayCircle, RefreshCcw } from "lucide-react";
import type { MixtapeTrack } from "@workspace/api-client-react";

const queryClient = new QueryClient();

function CassetteIllustration() {
  return (
    <svg width="280" height="172" viewBox="0 0 280 172" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Drop shadow */}
      <rect x="6" y="9" width="274" height="158" rx="14" fill="#080400" opacity="0.55" />

      {/* Body */}
      <rect x="3" y="3" width="274" height="158" rx="14" fill="#1c1108" stroke="#c8905e" strokeWidth="2" strokeLinejoin="round" />

      {/* Subtle top-edge highlight */}
      <rect x="5" y="5" width="270" height="6" rx="5" fill="#ffffff" opacity="0.04" />

      {/* Label area */}
      <rect x="16" y="14" width="248" height="62" rx="5" fill="#ede2c4" stroke="#b07840" strokeWidth="1.5" />

      {/* Inner label border */}
      <rect x="20" y="18" width="240" height="54" rx="3" fill="none" stroke="#b07840" strokeWidth="0.6" opacity="0.45" />

      {/* Faint label ruled lines */}
      <line x1="24" y1="37" x2="256" y2="37" stroke="#8b5e28" strokeWidth="0.5" opacity="0.3" />
      <line x1="24" y1="52" x2="256" y2="52" stroke="#8b5e28" strokeWidth="0.5" opacity="0.3" />

      {/* VOL. 01 label text */}
      <text
        x="140"
        y="51"
        textAnchor="middle"
        fontSize="22"
        fontFamily="'Caveat', cursive"
        fontWeight="700"
        fill="#3d1f00"
        letterSpacing="2"
      >
        VOL. 01
      </text>

      {/* Small decorative side marks on label */}
      <line x1="24" y1="44" x2="30" y2="44" stroke="#b07840" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <line x1="250" y1="44" x2="256" y2="44" stroke="#b07840" strokeWidth="1" strokeLinecap="round" opacity="0.6" />

      {/* Corner screw holes — top */}
      <circle cx="22" cy="22" r="5" fill="#0e0a04" stroke="#c8905e" strokeWidth="1.2" />
      <line x1="19.5" y1="22" x2="24.5" y2="22" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="22" y1="19.5" x2="22" y2="24.5" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />

      <circle cx="258" cy="22" r="5" fill="#0e0a04" stroke="#c8905e" strokeWidth="1.2" />
      <line x1="255.5" y1="22" x2="260.5" y2="22" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="258" y1="19.5" x2="258" y2="24.5" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />

      {/* Corner screw holes — bottom */}
      <circle cx="22" cy="145" r="5" fill="#0e0a04" stroke="#c8905e" strokeWidth="1.2" />
      <line x1="19.5" y1="145" x2="24.5" y2="145" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="22" y1="142.5" x2="22" y2="147.5" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />

      <circle cx="258" cy="145" r="5" fill="#0e0a04" stroke="#c8905e" strokeWidth="1.2" />
      <line x1="255.5" y1="145" x2="260.5" y2="145" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />
      <line x1="258" y1="142.5" x2="258" y2="147.5" stroke="#c8905e" strokeWidth="0.8" strokeLinecap="round" />

      {/* ── Left reel ── */}
      {/* Outer ring */}
      <circle cx="82" cy="112" r="32" fill="#0e0a04" stroke="#c8905e" strokeWidth="1.5" />
      {/* Tape wound around reel */}
      <circle cx="82" cy="112" r="25" fill="none" stroke="#6b4a28" strokeWidth="4" opacity="0.5" />
      <circle cx="82" cy="112" r="19" fill="none" stroke="#6b4a28" strokeWidth="3" opacity="0.35" />
      {/* Hub */}
      <circle cx="82" cy="112" r="11" fill="#1c1108" stroke="#c8905e" strokeWidth="1.3" />
      {/* Spokes — 3 at 120° (270°, 30°, 150°) */}
      <line x1="82" y1="101" x2="82" y2="85" stroke="#c8905e" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="90.5" y1="117" x2="103.9" y2="124.8" stroke="#c8905e" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="73.5" y1="117" x2="60.1" y2="124.8" stroke="#c8905e" strokeWidth="1.2" strokeLinecap="round" />
      {/* Hub center dot */}
      <circle cx="82" cy="112" r="3" fill="#c8905e" opacity="0.7" />

      {/* ── Right reel ── */}
      <circle cx="198" cy="112" r="32" fill="#0e0a04" stroke="#c8905e" strokeWidth="1.5" />
      <circle cx="198" cy="112" r="25" fill="none" stroke="#6b4a28" strokeWidth="4" opacity="0.5" />
      <circle cx="198" cy="112" r="19" fill="none" stroke="#6b4a28" strokeWidth="3" opacity="0.35" />
      <circle cx="198" cy="112" r="11" fill="#1c1108" stroke="#c8905e" strokeWidth="1.3" />
      <line x1="198" y1="101" x2="198" y2="85" stroke="#c8905e" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="206.5" y1="117" x2="219.9" y2="124.8" stroke="#c8905e" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="189.5" y1="117" x2="176.1" y2="124.8" stroke="#c8905e" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="198" cy="112" r="3" fill="#c8905e" opacity="0.7" />

      {/* Tape guide window (bottom center) */}
      <rect x="114" y="140" width="52" height="16" rx="3" fill="#0a0704" stroke="#c8905e" strokeWidth="1.2" />
      {/* Tape path lines inside window */}
      <line x1="120" y1="145" x2="160" y2="145" stroke="#6b4a28" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <line x1="120" y1="150" x2="160" y2="150" stroke="#6b4a28" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

      {/* Guide pins on either side of tape window */}
      <circle cx="110" cy="148" r="3.5" fill="#0e0a04" stroke="#c8905e" strokeWidth="1" />
      <circle cx="170" cy="148" r="3.5" fill="#0e0a04" stroke="#c8905e" strokeWidth="1" />

      {/* Center spindle notch */}
      <circle cx="140" cy="148" r="4" fill="#0e0a04" stroke="#c8905e" strokeWidth="1" />
    </svg>
  );
}

function CassetteWinding() {
  return (
    <span className="inline-flex items-center gap-[3px]">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          className="block w-[3px] rounded-full bg-current"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.12,
            ease: "easeInOut",
          }}
          style={{ height: "18px", originY: "center" }}
        />
      ))}
    </span>
  );
}

function ReelCircles() {
  return (
    <span className="inline-flex items-center gap-1.5 mr-3">
      {[0, 1].map((i) => (
        <span
          key={i}
          className="w-4 h-4 rounded-full border-2 border-primary/50 inline-flex items-center justify-center"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
        </span>
      ))}
    </span>
  );
}

function TrackCard({ track, index }: { track: MixtapeTrack; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 + 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-4 py-8"
    >
      <div className="absolute -left-12 sm:-left-16 top-2 font-mono text-xs sm:text-sm text-primary/40 font-bold hidden sm:block">
        {String(track.track_number).padStart(2, "0")}
      </div>

      <blockquote className="font-serif text-2xl sm:text-3xl text-foreground leading-snug">
        "{track.quote}"
      </blockquote>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground/80">{track.guest_name}</span>
        <span className="w-1 h-1 rounded-full bg-white/20" />
        <span className="italic">{track.episode_title}</span>
        <span className="w-1 h-1 rounded-full bg-white/20" />
        <span className="font-mono text-primary/60 bg-primary/10 px-2 py-0.5 rounded text-xs border border-primary/20">
          {track.timestamp}
        </span>
      </div>

      <div className="font-handwriting text-xl sm:text-2xl text-foreground/70 -rotate-1 opacity-80">
        {track.liner_note}
      </div>

      {track.post_url && (
        <a
          href={track.post_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-foreground hover:bg-primary px-3 py-1.5 rounded-full border border-primary/30 transition-colors w-fit"
        >
          <PlayCircle className="w-4 h-4" />
          Listen to the episode
        </a>
      )}
    </motion.div>
  );
}

function SideHeader({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="flex items-center mb-2 pb-4 border-b border-white/10"
    >
      <ReelCircles />
      <h2 className="font-serif text-3xl text-primary">{label}</h2>
    </motion.div>
  );
}

function MixtapeApp() {
  const [profile, setProfile] = useState("");
  const [mood, setMood] = useState("");
  const [mixTracks, setMixTracks] = useState<MixtapeTrack[] | null>(null);

  const generateMixtape = useGenerateMixtape();

  const handleGenerate = () => {
    if (!profile.trim() || !mood.trim()) return;
    setMixTracks(null);
    generateMixtape.mutate(
      { data: { profile, mood } },
      {
        onSuccess: (response) => {
          setMixTracks(response.tracks);
        },
      }
    );
  };

  const handleReset = () => {
    setProfile("");
    setMood("");
    setMixTracks(null);
    generateMixtape.reset();
  };

  const sideA = mixTracks?.slice(0, 3) ?? [];
  const sideB = mixTracks?.slice(3, 5) ?? [];

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center py-12 px-6 sm:px-12 relative overflow-hidden selection:bg-primary selection:text-primary-foreground">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-amber-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-2xl relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 mt-8"
        >
          <div className="flex justify-center mb-6">
            <CassetteIllustration />
          </div>
          <h1 className="font-serif text-6xl sm:text-7xl mb-4 text-foreground tracking-tight leading-none text-shadow-sm">
            Lenny Mixtape
          </h1>
          <p className="text-muted-foreground text-lg sm:text-xl font-handwriting tracking-wide">
            A handwritten playlist from the Lenny's Podcast archive.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!mixTracks && !generateMixtape.isSuccess ? (
            <motion.div
              key="input-section"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
              className="w-full space-y-8 bg-card/40 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-white/5 shadow-xl"
            >
              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground/80 uppercase tracking-wider">
                  Who are you right now?
                </label>
                <Textarea
                  placeholder="e.g. PMM, mom, job hunting..."
                  className="resize-none bg-background/50 border-white/10 text-lg h-24 focus-visible:ring-primary focus-visible:border-primary transition-all placeholder:text-muted-foreground/50"
                  value={profile}
                  onChange={(e) => setProfile(e.target.value)}
                  disabled={generateMixtape.isPending}
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground/80 uppercase tracking-wider">
                  What's the mood?
                </label>
                <Textarea
                  placeholder="e.g. spiraling, need hope..."
                  className="resize-none bg-background/50 border-white/10 text-lg h-24 focus-visible:ring-primary focus-visible:border-primary transition-all placeholder:text-muted-foreground/50"
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  disabled={generateMixtape.isPending}
                />
              </div>

              <div className="pt-4 flex flex-col items-center">
                {generateMixtape.isError && (
                  <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive-foreground font-handwriting text-xl text-center">
                    Something went wrong making your mix. Try again?
                  </div>
                )}

                <Button
                  size="lg"
                  className="w-full sm:w-auto px-12 h-14 text-lg font-semibold rounded-full group overflow-hidden relative shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
                  onClick={handleGenerate}
                  disabled={generateMixtape.isPending || !profile.trim() || !mood.trim()}
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                  {generateMixtape.isPending ? (
                    <span className="flex items-center gap-3 font-handwriting tracking-wide text-2xl">
                      <CassetteWinding />
                      Finding your tracks...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">Make my mix</span>
                  )}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results-section"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex flex-col"
            >
              <div className="flex items-center justify-end mb-8">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleReset}
                  className="text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-full"
                >
                  <RefreshCcw className="w-4 h-4 mr-2" />
                  Make another
                </Button>
              </div>

              {/* Side A */}
              <SideHeader label="Side A" delay={0.1} />
              <div className="relative flex flex-col">
                {sideA.map((track, i) => (
                  <div key={track.track_number} className="relative">
                    <TrackCard track={track} index={i} />
                    {i < sideA.length - 1 && (
                      <div className="border-t border-white/8" />
                    )}
                  </div>
                ))}
              </div>

              {/* Side B */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-12"
              >
                <SideHeader label="Side B" delay={0.9} />
                <div className="relative flex flex-col">
                  {sideB.map((track, i) => (
                    <div key={track.track_number} className="relative">
                      <TrackCard track={track} index={i + 3} />
                      {i < sideB.length - 1 && (
                        <div className="border-t border-white/8" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="mt-16 pt-8 border-t border-white/10 text-center"
              >
                <div className="font-serif text-2xl text-primary/60 italic">End of tape</div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <MixtapeApp />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
