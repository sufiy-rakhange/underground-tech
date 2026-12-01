import { useState } from "react";
import {
    Menu,
    X,
    ArrowUpRight,
    Play,
} from "lucide-react";

const navigation = [
    { name: "Home", href: "#home" },
    { name: "Videos", href: "#videos" },
    { name: "Categories", href: "#categories" },
    { name: "About", href: "#about" },
];

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="fixed top-0 left-0 z-50 w-full border-b border-white/5 bg-zinc-950/90 backdrop-blur-xl">
            <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">

                {/* Logo & Branding */}
                <a
                    href="#home"
                    className="group flex items-center gap-3"
                    onClick={closeMenu}
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 font-black text-white transition-transform duration-300 group-hover:scale-105">
                        UT
                    </div>

                    <div className="flex flex-col">
                        <span className="text-sm font-bold tracking-wide text-white sm:text-base">
                            Underground Tech
                        </span>

                        <span className="text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                            Technology & Beyond
                        </span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navigation.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="group relative py-2 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
                        >
                            {item.name}

                            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Subscribe Button */}
                <a
                    href="https://www.youtube.com/@Undergroundtech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-orange-400 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 sm:flex"
                >
                    <Play size={17} fill="currentColor" />
                    Subscribe
                    <ArrowUpRight size={15} />
                </a>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
                >
                    {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="border-t border-white/10 bg-zinc-950 px-5 py-4 md:hidden">
                    <div className="flex flex-col gap-1">
                        {navigation.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={closeMenu}
                                className="rounded-lg px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                            >
                                {item.name}
                            </a>
                        ))}

                        <a
                            href="https://www.youtube.com/@Undergroundtech"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMenu}
                            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-400"
                        >
                            <Play size={18} fill="currentColor" />
                            Subscribe on YouTube
                            <ArrowUpRight size={16} />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Navbar;