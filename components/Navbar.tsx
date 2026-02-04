"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4"
        >
            <div className="glass rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="size-8 rounded-full bg-linear-to-br from-primary-gradient-start to-primary-gradient-end flex items-center justify-center">
                        <span className="text-white font-bold text-lg">V</span>
                    </div>
                    <span className="font-bold text-xl tracking-tight hidden sm:block">vido</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
                    <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</Link>
                    <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</Link>
                </div>

                {/* CTA & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <Button variant="default" className="rounded-full bg-linear-to-r from-primary-gradient-start to-primary-gradient-end hover:opacity-90 transition-opacity">
                        Get Started
                    </Button>
                    <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute top-20 left-4 right-4 glass rounded-2xl p-6 flex flex-col gap-4 md:hidden"
                >
                    <Link href="#features" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Features</Link>
                    <Link href="#how-it-works" className="text-lg font-medium" onClick={() => setIsOpen(false)}>How it Works</Link>
                    <Link href="#pricing" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Pricing</Link>
                </motion.div>
            )}
        </motion.nav>
    );
}
