import React from 'react'

export function FeaturesSection() {
    return (
        <section id="features-section" className="section-html h-[200vh] relative">
            <div className="sticky top-0 h-screen w-full flex items-center justify-end px-4 md:px-24 pointer-events-none">
                <div className="w-full md:w-[50%] flex flex-col justify-center h-full pointer-events-auto features-container">
                    <div className="feature-item opacity-0 translate-y-10 blur-[8px] mb-16">
                        <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-gradient mb-4">Always-In Focus</h2>
                        <p className="text-lg md:text-xl font-inter text-white/70 max-w-md">Titanium-grade AMOLED. Visible in any light.</p>
                    </div>
                    <div className="feature-item opacity-0 translate-y-10 blur-[8px] mb-16">
                        <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-gradient mb-4">72hr Battery Life</h2>
                        <p className="text-lg md:text-xl font-inter text-white/70 max-w-md">Power that outlasts your ambitions.</p>
                    </div>
                    <div className="feature-item opacity-0 translate-y-10 blur-[8px]">
                        <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-gradient mb-4">Health Intelligence</h2>
                        <p className="text-lg md:text-xl font-inter text-white/70 max-w-md">Real-time insights. Medical-grade sensors.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
