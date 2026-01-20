'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hasScrolled, setHasScrolled] = useState(false);

    useEffect(() => {
        return scrollY.on('change', (latest) => {
            setHasScrolled(latest > 50);
        });
    }, [scrollY]);

    const navLinks = [
        { name: 'Features', href: '#features' },
        { name: 'Specs', href: '#specifications' },
        { name: 'Order', href: '#experience' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-[100] h-16 flex items-center px-8 md:px-20 justify-between transition-all duration-500 ${hasScrolled ? 'bg-white/70 backdrop-blur-3xl border-b border-black/[0.03]' : 'bg-transparent'
                }`}
        >
            {/* Apple Logo */}
            <Link href="/" className="flex items-center hover:opacity-100 transition-all duration-500 hover:scale-110">
                <svg
                    viewBox="0 0 384 512"
                    width="24"
                    height="24"
                    fill="currentColor"
                    className="text-apple-black"
                >
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path>
                </svg>
            </Link>

            {/* Nav Links - Desktop */}
            <div className="hidden lg:flex gap-16 items-center">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="text-[11px] uppercase tracking-[0.25em] font-black text-apple-black/40 hover:text-apple-black transition-all duration-500"
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            {/* Action Icons */}
            <div className="flex items-center gap-10">
                <button className="opacity-40 hover:opacity-100 transition-all hover:scale-110">
                    <svg width="20" height="20" viewBox="0 0 15 15" fill="none" className="stroke-apple-black">
                        <circle cx="7" cy="7" r="5.5" strokeWidth="1.5" />
                        <line x1="11" y1="11" x2="14" y2="14" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                </button>
                <button className="opacity-40 hover:opacity-100 transition-all hover:scale-110">
                    <svg width="18" height="20" viewBox="0 0 14 16" fill="none" className="stroke-apple-black">
                        <path d="M1 4.5V14C1 14.5523 1.44772 15 2 15H12C12.5523 15 13 14.5523 13 14V4.5" strokeWidth="1.5" />
                        <path d="M4 6V3C4 1.34315 5.34315 0 7 0C8.65685 0 10 1.34315 10 3V6" strokeWidth="1.5" />
                    </svg>
                </button>
            </div>
        </motion.nav>
    );
}
