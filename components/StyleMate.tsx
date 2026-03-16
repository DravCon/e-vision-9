"use client";

import { motion } from "framer-motion";
import { CheckCircle, Shirt, Sun, Calendar, Star } from "lucide-react";

const features = [
  {
    icon: Shirt,
    title: "Smart Wardrobe Catalog",
    desc: "Photograph and categorize every item you own. StyleMate learns your wardrobe better than you do.",
  },
  {
    icon: Sun,
    title: "Daily AI Outfit Picks",
    desc: "Wake up to curated outfit suggestions based on your calendar, weather, and personal style profile.",
  },
  {
    icon: Calendar,
    title: "Occasion-Aware Styling",
    desc: "Date night, board meeting, or casual Friday — StyleMate always knows what fits the moment.",
  },
  {
    icon: Star,
    title: "Style Learns Over Time",
    desc: "The more you use it, the better it knows you. Rate outfits and StyleMate evolves with your taste.",
  },
];

const mockOutfits = [
  { label: "Today's Pick", items: ["Navy Blazer", "White Oxford", "Chinos", "Derby Shoes"], mood: "Business Casual" },
  { label: "Weekend Vibe", items: ["Oversized Tee", "Slim Jeans", "Sneakers"], mood: "Casual" },
];

export default function StyleMate() {
  return (
    <section id="stylemate" className="py-28 bg-zinc-950 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-purple-400 mb-4 block">
            Featured App
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Meet <span className="gradient-text">StyleMate</span>
          </h2>
          <p className="mt-5 text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed">
            The AI stylist that lives in your pocket. StyleMate catalogs your
            wardrobe and uses Generative AI to suggest the perfect outfit every
            single day — so you never stare at a full closet feeling like you
            have nothing to wear.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — features */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{f.title}</h4>
                    <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              );
            })}

            <div className="flex flex-wrap gap-3 pt-2">
              <span className="px-4 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 text-sm">
                Available on iOS
              </span>
              <span className="px-4 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 text-sm">
                Available on Android
              </span>
            </div>
          </motion.div>

          {/* Right — mock app UI */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative w-72">
              {/* Phone frame */}
              <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-6 shadow-2xl shadow-purple-500/10">
                {/* App header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-zinc-500">Good morning!</p>
                    <p className="font-bold text-white text-lg">StyleMate</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                    <Shirt size={16} className="text-white" />
                  </div>
                </div>

                {/* Outfit cards */}
                <div className="space-y-4">
                  {mockOutfits.map((outfit, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-2xl ${
                        i === 0
                          ? "bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30"
                          : "bg-zinc-800 border border-zinc-700"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-zinc-400">
                          {outfit.label}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            i === 0
                              ? "bg-purple-500/30 text-purple-300"
                              : "bg-zinc-700 text-zinc-400"
                          }`}
                        >
                          {outfit.mood}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {outfit.items.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 text-sm text-zinc-300"
                          >
                            <CheckCircle
                              size={12}
                              className={
                                i === 0 ? "text-purple-400" : "text-zinc-600"
                              }
                            />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI tag */}
                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  AI suggestions updated · Just now
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-purple-500/30">
                AI-Powered
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
