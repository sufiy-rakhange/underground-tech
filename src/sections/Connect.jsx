import { motion } from "motion/react";
import { ArrowUpRight, Play, Radio, Sparkles } from "lucide-react";

const channelUrl = "https://www.youtube.com/@UndergroundTech";

function Connect() {
    return (
        <section
            id="connect"
            className="relative overflow-hidden bg-zinc-950 px-5 py-24 sm:px-8 lg:py-32"
        >
            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-red-600/[0.07] blur-[150px]" />

                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:70px_70px]" />
            </div>

            <div className="relative mx-auto max-w-7xl">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center"
                >
                    <div className="mb-4 flex items-center justify-center gap-2">
                        <Radio size={16} className="text-red-500" />

                        <span className="text-sm font-medium tracking-[0.25em] text-red-500 uppercase">
                            Stay Connected
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        The tech journey
                        <span className="text-red-500"> CONTINUES.</span>
                    </h2>

                    <p className="mx-auto mt-5 text-sm leading-7 text-zinc-400 sm:text-base text-center">
                        Discover new gadgets, honest reviews, interesting technology,
                        and everything in between. Join the Underground Tech community.
                    </p>
                </motion.div>

                {/* Main CTA card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
                >
                    {/* Decorative background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-red-950/50 via-zinc-900 to-zinc-950" />

                    <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-red-500/10" />
                    <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-red-500/10" />
                    <div className="absolute right-10 top-0 h-60 w-60 rounded-full bg-red-600/10 blur-[100px]" />

                    <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
                        {/* Left content */}
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1.5">
                                <Sparkles size={14} className="text-red-400" />

                                <span className="text-xs font-medium text-red-300">
                                    Technology & Beyond
                                </span>
                            </div>

                            <h3 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                                Don't just watch
                                <br />
                                <span className="text-red-500">technology evolve.</span>
                                <br />
                                Explore it with us.
                            </h3>

                            <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
                                Subscribe to Underground Tech and be part of a community
                                that loves discovering, testing, and talking about
                                technology.
                            </p>

                            <a
                                href={channelUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-red-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.25)]"
                            >
                                <Play size={17} fill="currentColor" />

                                Subscribe on YouTube

                                <ArrowUpRight size={17} />
                            </a>
                        </div>

                        {/* Right visual */}
                        <div className="relative flex items-center justify-center py-8 lg:py-12">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 35,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                className="absolute h-64 w-64 rounded-full border border-dashed border-red-500/20 sm:h-80 sm:w-80"
                            />

                            <div className="absolute h-52 w-52 rounded-full bg-red-600/10 blur-3xl sm:h-72 sm:w-72" />

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                className="relative flex h-48 w-48 flex-col items-center justify-center rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl sm:h-64 sm:w-64"
                            >
                                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-600 shadow-lg shadow-red-600/20 sm:h-24 sm:w-24">
                                    <Play
                                        size={40}
                                        fill="white"
                                        className="ml-1 text-white sm:h-12 sm:w-12"
                                    />
                                </div>

                                <span className="text-center text-lg font-black tracking-wider text-white sm:text-xl">
                                    UNDERGROUND
                                </span>

                                <span className="mt-1 text-xs font-medium tracking-[0.3em] text-red-500">
                                    TECH
                                </span>
                            </motion.div>

                            {/* Floating label */}
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -bottom-2 right-0 rounded-xl border border-white/10 bg-zinc-900/90 px-4 py-3 shadow-xl sm:bottom-4 sm:right-2"
                            >
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-red-500" />

                                    <span className="text-xs font-medium text-zinc-300">
                                        New videos & tech discoveries
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom text */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-10 text-center"
                >
                    <p className="text-xs tracking-[0.2em] text-zinc-600 uppercase">
                        Stay curious. Stay connected. Stay underground.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

export default Connect;