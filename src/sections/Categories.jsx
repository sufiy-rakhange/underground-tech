
import { motion } from "motion/react";
import {
    ArrowUpRight,
    Smartphone,
    Laptop,
    Watch,
    Headphones,
    House,
    Gamepad2,
} from "lucide-react";

const categories = [
    {
        name: "Tablets & Smartphones",
        description: "Explore mobile technology, tablets, and everyday devices.",
        icon: Smartphone,
        number: "01",
        color: "from-red-600/20 to-transparent",
    },
    {
        name: "Laptops & Computers",
        description: "Performance, productivity, gaming, and computing.",
        icon: Laptop,
        number: "02",
        color: "from-blue-600/20 to-transparent",
    },
    {
        name: "Smartwatches & Wearables",
        description: "Wearable technology that makes life smarter.",
        icon: Watch,
        number: "03",
        color: "from-purple-600/20 to-transparent",
    },
    {
        name: "Accessories & Gadgets",
        description: "Interesting tech, accessories, and hidden gems.",
        icon: Headphones,
        number: "04",
        color: "from-amber-600/20 to-transparent",
    },
    {
        name: "Smart Home",
        description: "Connected devices and technology for your home.",
        icon: House,
        number: "05",
        color: "from-emerald-600/20 to-transparent",
    },
    {
        name: "Gaming",
        description: "Gaming hardware, accessories, and experiences.",
        icon: Gamepad2,
        number: "06",
        color: "from-pink-600/20 to-transparent",
    },
];

function Categories() {
    return (
        <section
            id="categories"
            className="relative overflow-hidden bg-zinc-900 px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-red-600/5 blur-[130px]" />

            <div className="relative mx-auto max-w-7xl">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14"
                >
                    <div className="mb-4 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-500" />
                        <span className="text-xs font-bold tracking-[0.25em] text-red-500 uppercase">
                            Explore your interests
                        </span>
                    </div>

                    <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Explore <span className="text-red-500">Tech</span>
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-zinc-200 sm:text-base">
                        From everyday gadgets to cutting-edge technology.
                        Find something that sparks your curiosity.
                    </p>
                </motion.div>

                {/* Category grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {categories.map((category, index) => {
                        const Icon = category.icon;

                        return (
                            <motion.a
                                key={category.number}
                                // href="#videos"
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                whileHover={{ y: -10 }}
                                className="group relative overflow-hidden rounded-2xl border border-white/30 bg-zinc-950 p-6 transition-colors duration-300 hover:border-red-500/30 sm:p-8"
                            >
                                {/* Gradient background */}
                                <div
                                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.color} opacity-50 transition-opacity duration-300 group-hover:opacity-100`}
                                />

                                {/* Decorative circle */}
                                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/5 transition-transform duration-700 group-hover:scale-150 group-hover:border-red-500/10" />

                                {/* Content */}
                                <div className="relative z-10">
                                    <div className="flex items-start justify-between">
                                        {/* Icon */}
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-300 group-hover:border-red-500/30 group-hover:bg-red-500/10 group-hover:text-red-400">
                                            <Icon size={26} strokeWidth={1.7} />
                                        </div>

                                        {/* Number */}
                                        <span className="text-xs font-medium tracking-widest text-zinc-600 transition-colors duration-300 group-hover:text-red-400">
                                            {category.number}
                                        </span>
                                    </div>

                                    <h3 className="mt-8 text-xl font-bold text-white transition-colors duration-300 group-hover:text-red-400">
                                        {category.name}
                                    </h3>

                                    <p className="mt-3 max-w-xs text-sm leading-6 text-zinc-500 transition-colors duration-300 group-hover:text-zinc-200">
                                        {category.description}
                                    </p>

                                    {/* Explore link */}
                                    {/* <div className="mt-7 flex items-center justify-between">
                                        <span className="text-xs font-semibold tracking-wide text-zinc-500 transition-colors duration-300 group-hover:text-red-400">
                                            EXPLORE CATEGORY
                                        </span>

                                        <ArrowUpRight
                                            size={18}
                                            className="text-zinc-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red-500"
                                        />
                                    </div> */}
                                </div>
                            </motion.a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Categories;