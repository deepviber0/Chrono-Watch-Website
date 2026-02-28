import React, { useEffect, useState } from 'react'
import { useProgress } from '@react-three/drei'

export function Loader() {
    const { progress } = useProgress()
    const [show, setShow] = useState(true)

    useEffect(() => {
        if (progress === 100) {
            const t = setTimeout(() => setShow(false), 500)
            return () => clearTimeout(t)
        }
    }, [progress])

    if (!show) return null

    return (
        <div className={`fixed inset-0 bg-[#050508] z-[100] flex flex-col items-center justify-center transition-opacity duration-500 ${progress === 100 ? 'opacity-0' : 'opacity-100'}`}>
            <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] via-[#7c3aed] to-[#ec4899] animate-pulse mb-8 glow-text tracking-widest">
                CHRONO
            </h1>
            <div className="w-64 h-[2px] bg-white/10 rounded overflow-hidden relative">
                <div
                    className="absolute top-0 left-0 h-full bg-[#3b82f6] shadow-[0_0_10px_#3b82f6] transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <div className="mt-4 text-[#f1f5f9] font-inter text-sm opacity-50">
                INITIALIZING CORE SYSTEMS... {Math.round(progress)}%
            </div>
        </div>
    )
}
