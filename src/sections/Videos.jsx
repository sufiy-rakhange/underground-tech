
import { motion } from "motion/react";
import {
    ArrowRight,
    ArrowUpRight,
    Play,
} from "lucide-react";
import useYouTubeVideos from "../hooks/useYoutubeVideos";
import DurationDisplay from "../helper/Duration.jsx";

function VideoCard({ video, index }) {
    return (
        <motion.a
            href={`${video.url}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`group block overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-950/20 ${video.featured ? "lg:col-span-2 lg:row-span-2" : ""
                }`}
        >
            {/* Thumbnail */}
            <div
                className={`relative overflow-hidden bg-gradient-to-br ${video.gradient} ${video.featured ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-video"
                    }`}
            >
                {/* Placeholder thumbnail artwork */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.15),transparent_65%)]" />

                    <div className="relative text-center transition-transform duration-500 group-hover:scale-110">
                        <h3
                            className={`mt-4 font-black tracking-tight text-white ${video.featured
                                ? "text-5xl sm:text-7xl"
                                : "text-3xl sm:text-4xl"
                                }`}
                        >
                            <img src={`${video.thumbnail}`} alt="" />
                        </h3>

                        <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-red-600" />
                    </div>
                </div>

                {/* Thumbnail overlays */}
                <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/30" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-red-500 group-hover:bg-red-600">
                        <Play size={20} fill="currentColor" className="ml-1" />
                    </div>
                </div>

                {/* Duration */}
                <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 text-xs font-medium text-white">
                    <DurationDisplay seconds={video.durationSeconds} />
                </span>
            </div>

            {/* Card content */}
            <div className="p-5">
                <h3 className="line-clamp-2 text-base font-bold leading-6 text-white transition-colors group-hover:text-red-400 sm:text-lg">
                    {video.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">
                    {video.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-medium tracking-wide text-zinc-100 transition-colors duration-300 group-hover:text-red-400">
                        UNDERGROUND TECH
                    </span>

                    <ArrowUpRight
                        size={17}
                        className="text-zinc-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500"
                    />
                </div>
            </div>
        </motion.a>
    );
}

function Videos() {
    const { videos, loading, error } = useYouTubeVideos(6);

    return (
        <section
            id="videos"
            className="relative overflow-hidden bg-zinc-950 px-5 py-8 sm:px-8 lg:px-12"
        >
            {/* Ambient background */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-600/5 blur-[130px]" />

            <div className="relative mx-auto max-w-7xl">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
                >
                    <div>
                        <div className="mb-4 flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-red-500" />
                            <span className="text-xs font-bold tracking-[0.25em] text-red-500 uppercase">
                                On the channel
                            </span>
                        </div>

                        <h2 className="text-4xl text-left tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Latest <span className="text-red-500">Videos.</span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-250 sm:text-base">
                            Fresh reviews, hands-on testing, and tech worth talking about.
                        </p>
                    </div>

                    <a
                        href="https://www.youtube.com/@UndergroundTech/videos"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/50 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-red-500/40 hover:bg-red-500/5"
                    >
                        <Play size={18} className="text-red-500" />
                        View All Videos
                        <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </a>
                </motion.div>

                {/* Video grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {videos.map((video, index) => (
                        <VideoCard key={video.id} video={video} index={index} />
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-16 text-center"
                >
                    <p className="text-sm text-zinc-500">
                        There&apos;s always something new to discover.
                    </p>

                    <a
                        href="https://www.youtube.com/@UndergroundTech"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-500 transition-colors hover:text-red-400"
                    >
                        Subscribe to Underground Tech
                        <ArrowUpRight size={16} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

export default Videos;