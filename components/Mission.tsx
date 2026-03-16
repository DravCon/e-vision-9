"use client";

import { motion } from "framer-motion";
import { Brain, Rocket, Users } from "lucide-react";

const pillars = [
  {
    icon: Brain,
    title: "AI-First Thinking",
    desc: "Every app we build starts with a question: how can AI make this genuinely smarter, faster, and more personal for the user?",
    color: "from-purple-500 to-violet-600",
    glow: "group-hover:shadow-purple-500/30",
  },
  {
    icon: Users,
    title: "Built Around People",
    desc: "We design for individuals and small businesses — not enterprises. Real use cases, real workflows, real results.",
    color: "from-pink-500 to-rose-600",
    glow: "group-hover:shadow-pink-500/30",
  },
  {
    icon: Rocket,
    title: "Fast & Personal",
    desc: "We move quickly. When you bring us a problem, we work to deliver a solution that fits your world — not a generic template.",
    color: "from-orange-500 to-amber-500",
    glow: "group-hover:shadow-orange-500/30",
  },
];

export default function Mission() {
  return (
    <section id="mission" className="py-28 bg-zinc-950 relative overflow-hidden">
      {/* subtle divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-purple-400 mb-4 block">
            Our Mission
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            We believe every problem{" "}
            <span className="gradient-text">deserves a smart app.</span>
          </h2>
          <p className="mt-5 text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            E-Vision 9 was founded on a simple idea: Generative AI is powerful
            enough to solve the problems that software has always overlooked —
            the personal, the niche, the deeply human ones.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`group relative p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300 hover:shadow-2xl ${pillar.glow}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-5 shadow-lg`}
                >
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {pillar.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
