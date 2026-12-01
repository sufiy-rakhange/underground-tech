import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Play, Sparkles } from "lucide-react";
import heroVideo from "../videos/hero.mp4";

function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen min-h-[100svh] w-full max-w-none items-center justify-center overflow-hidden bg-zinc-950 px-5 py-32 sm:px-8"
        >
            {/* Background fallback */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#27211e_0%,#09090b_65%)]" />

            {/* Background video */}
            <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
            >
                <source src={heroVideo} type="video/mp4" />
            </video>

            {/* Cinematic overlays */}
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-zinc-950" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

            {/* Orange ambient lighting */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[150px]" />

            {/* Subtle grid */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:70px_70px] opacity-40" />

            {/* Main content */}
            <div className="relative z-10 mx-auto w-full max-w-6xl text-center">

                {/* Intro label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-5 py-2.5 backdrop-blur-md"
                >
                    <Sparkles size={15} className="text-orange-400" />
                    <span className="text-xs font-semibold tracking-[0.25em] text-zinc-200 uppercase">
                        Technology • Reviews • Discovery
                    </span>
                </motion.div>

                {/* Main heading */}
                <div className="overflow-hidden">
                    <motion.h1
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-xl leading-tight font-black tracking-[0.12em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        WELCOME TO
                    </motion.h1>
                </div>

                <div className="mt-3 overflow-hidden">
                    <motion.h6
                        initial={{ opacity: 0, y: 70, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="text-4xl leading-tight font-black tracking-tight text-red-600 sm:text-6xl md:text-7xl lg:text-8xl"
                    >
                        UNDERGROUND TECH
                    </motion.h6>
                </div>

                {/* Decorative line */}
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 1050, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="mx-auto mt-8 h-[3px] rounded-full bg-red-600"
                />

                {/* Supporting text */}
                <motion.p
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 20 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="mx-auto mt-7 text-base leading-8 text-zinc-200 sm:text-lg"
                >
                    Explore the latest technology, discover innovative gadgets,
                    and get honest opinions on the products that matter.
                </motion.p>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.15 }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4"
                >
                    <a
                        href="#videos"
                        className="group inline-flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-xl hover:shadow-orange-500/30"
                    >
                        Explore Videos
                        <ArrowUpRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </a>

                    <a
                        href="https://www.youtube.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/10"
                    >
                        <Play size={16} fill="currentColor" />
                        Watch on YouTube
                    </a>
                </motion.div>

                {/* Bottom tagline */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="mt-16"
                >
                    <p className="text-xs font-medium tracking-[0.3em] text-zinc-400 uppercase">
                        Technology never stands still. Neither do we.
                    </p>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.a
                href="#videos"
                aria-label="Scroll to videos"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60 transition-colors hover:text-orange-400"
            >
                <ArrowDown size={23} />
            </motion.a>

            {/* Bottom fade */}
            <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-zinc-950 to-transparent" />
        </section>
    );
}

export default Hero;