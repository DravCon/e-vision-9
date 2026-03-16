"use client";

import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center">
              <Zap size={13} className="text-white" />
            </div>
            <span className="font-bold text-base text-white">
              E-Vision <span className="gradient-text">9</span>
            </span>
          </div>

          {/* Tagline */}
          <p className="text-zinc-500 text-sm text-center">
            Real Problems. Intelligent Apps. Built for You.
          </p>

          {/* Nav */}
          <div className="flex items-center gap-6 text-sm text-zinc-500">
            <a href="#mission" className="hover:text-zinc-300 transition-colors">
              Mission
            </a>
            <a href="#apps" className="hover:text-zinc-300 transition-colors">
              Apps
            </a>
            <a href="#stylemate" className="hover:text-zinc-300 transition-colors">
              StyleMate
            </a>
            <a href="#submit" className="hover:text-zinc-300 transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-800/40 text-center">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} E-Vision 9. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
