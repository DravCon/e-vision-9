"use client";

import { motion } from "framer-motion";
import { Shirt, Sparkles, ArrowRight, Clock } from "lucide-react";

const apps = [
  {
    name: "StyleMate",
    tagline: "Your AI-Powered Personal Stylist",
    desc: "Catalog your entire wardrobe and wake up every morning to AI-curated outfit suggestions tailored to your style, weather, and occasion.",
    icon: Shirt,
    color: "from-purple-500 to-pink-600",
    glow: "shadow-purple-500/20",
    badge: "Live Now",
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    href: "#stylemate",
    platforms: ["iOS", "Android"],
  },
  {
    name: "Coming Soon",
    tagline: "More AI Apps in the Pipeline",
    desc: "We're constantly building. Our next app is already in development — solving a real problem you've probably faced.",
    icon: Sparkles,
    color: "from-zinc-600 to-zinc-700",
    glow: "shadow-zinc-500/10",
    badge: "In Development",
    badgeColor: "bg-zinc-700/50 text-zinc-400 border-zinc-600/30",
    href: "#submit",
    platforms: ["iOS", "Android"],
  },
  {
    name: "Your Idea Here",
    tagline: "Tell Us What You Need",
    desc: "Have a problem that AI could solve? We want to hear it. Your challenge could become the next app we build.",
    icon: Clock,
    color: "from-orange-500 to-amber-500",
    glow: "shadow-orange-500/20",
    badge: "Submit Yours",
    badgeColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    href: "#submit",
    platforms: [],
  },
];

export default function Apps() {
  return (
    <section id="apps" className="py-28 bg-zinc-950/50 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/50 to-zinc-950 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-pink-400 mb-4 block">
            Our Apps
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Apps that <span className="gradient-text">actually get you.</span>
          </h2>
          <p className="mt-5 text-zinc-400 max-w-xl mx-auto text-lg">
            Each E-Vision 9 app is built around a real human need — powered by
            the latest Generative AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {apps.map((app, i) => {
            const Icon = app.icon;
            return (
              <motion.div
                key={app.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`group relative flex flex-col p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all duration-300 hover:shadow-2xl ${app.glow}`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${app.color} flex items-center justify-center mb-5 shadow-xl`}
                >
                  <Icon size={24} className="text-white" />
                </div>

                {/* Badge */}
                <span
                  className={`inline-flex w-fit items-center px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${app.badgeColor}`}
                >
                  {app.badge}
                </span>

                <h3 className="text-2xl font-bold text-white mb-1">
                  {app.name}
                </h3>
                <p className="text-sm text-zinc-500 mb-3">{app.tagline}</p>
                <p className="text-zinc-400 text-sm leading-relaxed flex-1">
                  {app.desc}
                </p>

                {/* Platforms */}
                {app.platforms.length > 0 && (
                  <div className="flex gap-2 mt-5">
                    {app.platforms.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-0.5 rounded-md bg-zinc-800 text-zinc-400 text-xs border border-zinc-700"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                )}

                <a
                  href={app.href}
                  className="mt-5 flex items-center gap-1.5 text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors group/link"
                >
                  {app.name === "Your Idea Here"
                    ? "Submit a problem"
                    : "Learn more"}
                  <ArrowRight
                    size={14}
                    className="group-hover/link:translate-x-1 transition-transform"
                  />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
