
import { motion } from "motion/react";
import {
    ArrowUpRight,
    CheckCircle2,
    Play,
    Sparkles,
} from "lucide-react";

const values = [
    {
        title: "Honest Reviews",
        description: "Real opinions. No unnecessary hype.",
    },
    {
        title: "Hands-On Testing",
        description: "We explore products beyond the spec sheet.",
    },
    {
        title: "Tech Discovery",
        description: "Finding interesting technology worth knowing about.",
    },
];

function About() {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-zinc-950 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-red-600/5 blur-[130px]" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">

                {/* Left visual */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 p-4 sm:p-6">

                        {/* Visual background */}
                        <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-red-950 via-zinc-900 to-black sm:min-h-[480px]">

                            {/* Ambient lighting */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.2),transparent_65%)]" />

                            {/* Decorative rings */}
                            <div className="absolute h-72 w-72 rounded-full border border-red-500/10 sm:h-96 sm:w-96" />
                            <div className="absolute h-56 w-56 rounded-full border border-white/5 sm:h-72 sm:w-72" />
                            <div className="absolute h-40 w-40 rounded-full border border-red-500/20 sm:h-52 sm:w-52" />

                            {/* Brand */}
                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="relative z-10 text-center"
                            >
                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-red-500/30 bg-red-600/10 shadow-2xl shadow-red-600/20 sm:h-32 sm:w-32">
                                    <Play
                                        size={48}
                                        fill="currentColor"
                                        className="ml-2 text-red-500 sm:h-16 sm:w-16"
                                    />
                                </div>

                                <p className="mt-7 text-xs font-semibold tracking-[0.35em] text-red-400 uppercase">
                                    Technology & Beyond
                                </p>

                                <h3 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                                    UNDERGROUND
                                    <span className="text-red-500"> TECH</span>
                                </h3>
                            </motion.div>

                            {/* Floating label */}
                            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white bg-black/30 px-4 py-2 backdrop-blur-md">
                                <Sparkles size={14} className="text-red-400" />
                                <span className="text-xs text-zinc-300">Stay curious</span>
                            </div>

                            {/* Bottom label */}
                            <div className="absolute bottom-5 right-5 rounded-xl border border-white bg-black/40 px-4 py-3 backdrop-blur-md">
                                <p className="text-xs font-bold text-white">
                                    TECH. TESTED. EXPLAINED.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Floating accent */}
                    {/* <div className="absolute -bottom-5 -right-5 hidden h-24 w-24 rounded-2xl border border-red-500/20 bg-red-600/5 sm:block" /> */}
                </motion.div>

                {/* Right content */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                >
                    {/* Label */}
                    <div className="mb-5 flex items-center justify-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-500" />
                        <span className="text-xs font-bold tracking-[0.25em] text-red-500 uppercase">
                            Who We Are
                        </span>
                    </div>

                    {/* Heading */}
                    <h2 className="text-4xl leading-tight font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                        More than just <span className="text-red-500">technology.</span>
                    </h2>

                    {/* Description */}
                    <p className="mt-7 text-base leading-8 text-zinc-400">
                        Underground Tech is all about exploring the world of technology,
                        one product at a time. From budget-friendly gadgets to powerful
                        devices, we bring you hands-on experiences, honest opinions,
                        and discoveries that help you make smarter decisions.
                    </p>

                    <p className="mt-4 text-base leading-8 text-zinc-400">
                        Whether you're a tech enthusiast or simply looking for your next
                        gadget, we're here to make technology interesting, accessible,
                        and worth exploring.
                    </p>

                    {/* Brand values */}
                    <div className="mt-9 space-y-5">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, x: 15 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="flex gap-4"
                            >
                                <CheckCircle2
                                    size={21}
                                    className="mt-1 shrink-0 text-red-500"
                                />

                                <div>
                                    <h3 className="text-sm font-bold text-white text-left">
                                        {value.title}
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-zinc-500">
                                        {value.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-10 flex flex-wrap gap-4">
                        <a
                            href="https://www.youtube.com/@UndergroundTech"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 rounded-full bg-red-600 px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-500 hover:shadow-xl hover:shadow-red-600/20"
                        >
                            <Play size={18} />
                            Subscribe to the Channel
                            <ArrowUpRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default About;