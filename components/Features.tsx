"use client";

import { motion } from "framer-motion";
import {
    Instagram,
    Youtube,
    Mail,
    Wand2,
    CalendarClock,
    BarChart3
} from "lucide-react";

const features = [
    {
        title: "AI Video Generation",
        description: "Turn text prompts into viral short-form videos in seconds. No editing skills needed.",
        icon: <Wand2 className="size-6 text-pink-500" />,
        gradient: "from-pink-500/10 to-purple-500/10"
    },
    {
        title: "Multi-Platform Scheduling",
        description: "Auto-post to Instagram Reels, YouTube Shorts, and TikTok at optimal times.",
        icon: <CalendarClock className="size-6 text-purple-500" />,
        gradient: "from-purple-500/10 to-indigo-500/10"
    },
    {
        title: "Email Marketing Integration",
        description: "Send video newsletters directly to your subscribers to boost engagement.",
        icon: <Mail className="size-6 text-blue-500" />,
        gradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
        title: "Analytics Dashboard",
        description: "Track performance across all platforms in one unified, beautiful dashboard.",
        icon: <BarChart3 className="size-6 text-green-500" />,
        gradient: "from-green-500/10 to-emerald-500/10"
    },
    {
        title: "Instagram Automation",
        description: "Auto-reply to comments and DMs to keep your audience engaged 24/7.",
        icon: <Instagram className="size-6 text-orange-500" />,
        gradient: "from-orange-500/10 to-red-500/10"
    },
    {
        title: "YouTube SEO Tools",
        description: "Auto-generate optimized titles, descriptions, and tags for maximum reach.",
        icon: <Youtube className="size-6 text-red-500" />,
        gradient: "from-red-500/10 to-pink-500/10"
    }
];

export function Features() {
    return (
        <section id="features" className="py-24 relative overflow-hidden">
            <div className="container px-4 md:px-6 relative z-10">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Everything you need to <span className="text-gradient">go viral</span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Stop wasting time on manual editing and scheduling. Let Vido handle the heavy lifting while you focus on creativity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`glass p-8 rounded-2xl hover:bg-glass-bg/80 transition-all duration-300 group`}
                        >
                            <div className={`size-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 border border-white/5`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
