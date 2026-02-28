import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';

export const metadata: Metadata = {
    title: 'SupplySide — Crypto Dilution Risk Analysis',
    description:
        'The most brutally honest supply-side analysis tool in crypto. See future token dilution before price reacts.',
    keywords: 'crypto, tokenomics, dilution risk, token unlocks, vesting, supply inflation',
    openGraph: {
        title: 'SupplySide — Crypto Dilution Risk Analysis',
        description: 'See future token dilution before price reacts.',
        type: 'website',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className="dark">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body className="min-h-screen" style={{ backgroundColor: '#0a0b0f' }}>
                <Navbar />
                <main className="min-h-screen pt-16">{children}</main>
                <footer className="border-t border-[#22263a] py-8 mt-16">
                    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <span className="text-amber-500 font-bold text-sm">SupplySide</span>
                            <span className="text-slate-600 text-sm">·</span>
                            <span className="text-slate-500 text-xs">Supply reality. Not price predictions.</span>
                        </div>
                        <div className="text-slate-600 text-xs max-w-md text-center md:text-right">
                            This tool surfaces structural supply-side risk. It does not constitute investment advice.
                            All data is for informational purposes only. Figures may be estimated.
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    );
}
