'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TrendingDown, BarChart2, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
    { href: '/screener', label: 'Screener' },
    { href: '/token/arb', label: 'Explore' },
];

export function Navbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#22263a]" style={{ backgroundColor: 'rgba(10,11,15,0.92)', backdropFilter: 'blur(16px)' }}>
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                        <TrendingDown className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                        <span className="font-bold text-white text-sm tracking-tight">SupplySide</span>
                        <span className="hidden sm:block text-[10px] text-slate-500 leading-none">Supply Risk Intelligence</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${pathname.startsWith(link.href)
                                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#1a1d27]'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/screener"
                        className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold bg-amber-500 text-black hover:bg-amber-400 transition-all"
                    >
                        View Screener →
                    </Link>
                </div>

                {/* Mobile toggle */}
                <button
                    className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#1a1d27]"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-[#22263a] px-4 py-4 flex flex-col gap-2" style={{ backgroundColor: '#0a0b0f' }}>
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="px-4 py-3 rounded-lg text-sm text-slate-300 hover:bg-[#1a1d27]"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/screener"
                        onClick={() => setMobileOpen(false)}
                        className="px-4 py-3 rounded-lg text-sm font-semibold bg-amber-500 text-black text-center"
                    >
                        View Screener →
                    </Link>
                </div>
            )}
        </nav>
    );
}
