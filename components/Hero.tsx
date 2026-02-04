"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Video, Sparkles } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-[100dvh] flex items-center justify-center pt-32 pb-20 overflow-hidden">

            {/* Background Ambience */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px] animate-pulse-glow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-pink-500/20 blur-[120px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
            </div>

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-primary/20 mb-8"
                >
                    <Sparkles className="size-4 text-primary" />
                    <span className="text-sm font-medium bg-clip-text text-transparent bg-linear-to-r from-primary-gradient-start to-primary-gradient-end">
                        AI-Powered Video Creation & Scheduling
                    </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-4xl"
                >
                    Create Viral Shorts <br />
                    <span className="text-gradient">Schedule Instantly</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl"
                >
                    Generate engaging short-form videos with AI and auto-schedule them to Instagram, YouTube, and TikTok. No editing skills required.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row items-center gap-4 mb-20"
                >
                    <Button size="lg" className="h-12 px-8 rounded-full text-lg bg-linear-to-r from-primary-gradient-start to-primary-gradient-end hover:opacity-90">
                        Start Creating Free
                        <ArrowRight className="ml-2 size-5" />
                    </Button>
                    <Button size="lg" variant="outline" className="h-12 px-8 rounded-full text-lg border-primary/20 hover:bg-primary/5">
                        View Demo
                    </Button>
                </motion.div>

                {/* Visual Mockup Area */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="relative w-full max-w-5xl aspect-video glass-card p-4 md:p-8 flex items-center justify-between gap-4 md:gap-8 overflow-hidden"
                >
                    {/* Fake UI: Video Generator */}
                    <div className="flex-1 h-full bg-background/50 rounded-xl p-4 border border-border/50 flex flex-col gap-3">
                        <div className="h-4 w-1/3 bg-muted rounded animate-pulse" />
                        <div className="flex-1 bg-muted/20 rounded-lg flex items-center justify-center border-2 border-dashed border-muted">
                            <Video className="size-12 text-muted-foreground/50" />
                        </div>
                        <div className="h-10 bg-primary/10 rounded-lg w-full flex items-center px-4">
                            <div className="text-xs text-primary font-medium">Generating script...</div>
                        </div>
                    </div>

                    {/* Fake UI: Scheduler */}
                    <div className="w-1/3 h-full hidden md:flex flex-col gap-3">
                        <div className="bg-background/50 rounded-xl p-4 border border-border/50  h-full flex flex-col gap-3">
                            <div className="flex items-center gap-2 mb-2">
                                <Calendar className="size-4 text-muted-foreground" />
                                <span className="text-sm font-medium">Queue</span>
                            </div>
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                                    <div className="size-8 rounded bg-gradient-to-br from-pink-500 to-orange-400 opacity-80" />
                                    <div className="flex-1 space-y-1">
                                        <div className="h-2 w-16 bg-muted rounded" />
                                        <div className="h-2 w-10 bg-muted/50 rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}
