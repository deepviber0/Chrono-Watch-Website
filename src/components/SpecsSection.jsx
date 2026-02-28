import React from 'react'

export function SpecsSection() {
    return (
        <section id="specs-section" className="section-html h-[200vh] relative z-10">
            <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-4 overflow-hidden pointer-events-none">
                {/* Parallax background */}
                <div className="parallax-bg absolute inset-0 opacity-0 z-[-1] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg%20viewBox=%220%200%20200%20200%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter%20id=%22noise%22%3E%3CfeTurbulence%20type=%22fractalNoise%22%20baseFrequency=%220.8%22%20numOctaves=%224%22%20stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20filter=%22url(%23noise)%22%20opacity=%220.5%22/%3E%3C/svg%3E')] bg-repeat" />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 z-10 w-full max-w-5xl mt-[40vh] md:mt-[50vh] pointer-events-auto relative">
                    <div className="spec-item opacity-0 translate-y-10 glass-card p-4 md:p-6 rounded-xl border border-accent/20">
                        <div className="text-accent text-xs md:text-sm font-orbitron font-bold tracking-widest mb-1 md:mb-2 uppercase">Core</div>
                        <div className="text-lg md:text-2xl font-bold text-white mb-1">S9 SiP</div>
                        <div className="text-xs md:text-sm text-white/60 font-inter">Dual-core processing</div>
                    </div>
                    <div className="spec-item opacity-0 translate-y-10 glass-card p-4 md:p-6 rounded-xl border border-[#3b82f6]/20">
                        <div className="text-[#3b82f6] text-xs md:text-sm font-orbitron font-bold tracking-widest mb-1 md:mb-2 uppercase">Display</div>
                        <div className="text-lg md:text-2xl font-bold text-white mb-1">3000 Nits</div>
                        <div className="text-xs md:text-sm text-white/60 font-inter">Peak brightness</div>
                    </div>
                    <div className="spec-item opacity-0 translate-y-10 glass-card p-4 md:p-6 rounded-xl border border-[#ec4899]/20">
                        <div className="text-[#ec4899] text-xs md:text-sm font-orbitron font-bold tracking-widest mb-1 md:mb-2 uppercase">Durability</div>
                        <div className="text-lg md:text-2xl font-bold text-white mb-1">100m Water</div>
                        <div className="text-xs md:text-sm text-white/60 font-inter">EN13319 certified</div>
                    </div>
                    <div className="spec-item opacity-0 translate-y-10 glass-card p-4 md:p-6 rounded-xl border border-white/20">
                        <div className="text-white text-xs md:text-sm font-orbitron font-bold tracking-widest mb-1 md:mb-2 uppercase">Sensors</div>
                        <div className="text-lg md:text-2xl font-bold text-white mb-1">Advanced</div>
                        <div className="text-xs md:text-sm text-white/60 font-inter">ECG & Blood Oxygen</div>
                    </div>
                </div>
            </div>
        </section>
    )
}
