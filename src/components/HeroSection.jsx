import React from 'react'

export function HeroSection() {
    return (
        <section className="section-html h-screen flex flex-col items-center justify-center pointer-events-none">
            <div className="hero-content text-center z-10 pointer-events-auto mt-64 md:mt-80 px-4 flex flex-col items-center">
                <h1 className="hero-heading text-5xl md:text-8xl lg:text-9xl font-black font-orbitron tracking-widest text-gradient mb-6 opacity-0 translate-y-8">
                    THE FUTURE ON YOUR WRIST
                </h1>
                <p className="hero-subheading text-lg md:text-2xl font-inter font-light tracking-wide text-white/80 mb-10 opacity-0 translate-y-8 max-w-3xl">
                    Engineered beyond time.
                </p>
                <button className="hero-cta opacity-0 translate-y-8 px-8 py-4 bg-transparent border border-[#3b82f6] text-white font-orbitron font-bold tracking-widest rounded transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] hover:bg-[#3b82f6]/10 uppercase text-sm glass-card relative overflow-hidden group">
                    <span className="relative z-10">Discover Ultra</span>
                    <div className="absolute inset-0 bg-[#3b82f6]/20 blur-xl group-hover:bg-[#3b82f6]/40 transition-all duration-300"></div>
                </button>
            </div>
        </section>
    )
}
