import React, { useRef, useState, useLayoutEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { Scene, dirLightRef, neonLightRef } from './components/Scene'
import { Loader } from './components/Loader'
import { HeroSection } from './components/HeroSection'
import { FeaturesSection } from './components/FeaturesSection'
import { SpecsSection } from './components/SpecsSection'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
    const watchRef = useRef(null)
    const appContainerRef = useRef(null)
    const [isLoaded, setIsLoaded] = useState(false)
    const baseScaleRef = useRef(1)

    const handleModelLoaded = React.useCallback((scale) => {
        baseScaleRef.current = scale || 1
        setIsLoaded(true)
    }, [])

    useLayoutEffect(() => {
        if (!isLoaded || !watchRef.current) return

        // Use matchMedia for responsive animations and automatic cleanup
        let mm = gsap.matchMedia(appContainerRef)

        mm.add({
            isDesktop: "(min-width: 769px)",
            isMobile: "(max-width: 768px)"
        }, (context) => {
            let { isMobile } = context.conditions
            const baseScale = baseScaleRef.current

            // Ensure our starting scale is explicitly defined based on normalization
            if (watchRef.current) {
                gsap.set(watchRef.current.scale, {
                    x: baseScale,
                    y: baseScale,
                    z: baseScale
                })
            }

            // --- 1. HERO SECTION (On Load) ---
            const heroIntroTl = gsap.timeline({ delay: 0.8 })

            // Text fades in BEHIND the watch
            heroIntroTl.to('.hero-heading, .hero-subheading, .hero-cta', {
                y: 0,
                opacity: 1,
                duration: 1.5,
                stagger: 0.2,
                ease: 'power3.out'
            })
            // Then after a second, the canvas smoothly sinks behind the text
            heroIntroTl.to('#canvas-container', {
                zIndex: 0, // from index.css start value 20 -> 0
                duration: 0.1 // z-index is discrete but we trigger it here
            }, "+=0.5")
            // Give text a subtle scale up when it comes to the front
            heroIntroTl.to('.hero-content', {
                scale: 1.05,
                duration: 1.2,
                ease: 'power2.out'
            }, "<")


            // --- 2. HERO TO FEATURES TRANSITION (Section 1 -> 2) ---
            // Triggered when scrolling DOWN from Section 1 into Section 2
            const heroToFeaturesTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#features-section',
                    // Start easing earlier for a smoother approach to Section 2
                    start: 'top 120%',
                    end: 'top top',
                    scrub: 1.5
                }
            })

            // Watch smoothly moves left, rotates, scales down
            // For desktop, x: -2.0 is safer than -3.5 for narrower screens like tablets
            heroToFeaturesTl.to(watchRef.current.position, {
                x: isMobile ? 0 : -2.0,
                y: 0, // ensure no offset
                ease: 'sine.inOut' // smoother easing
            }, 0)
            heroToFeaturesTl.to(watchRef.current.rotation, {
                x: -0.08,
                y: 0.4,
                ease: 'sine.inOut'
            }, 0)
            heroToFeaturesTl.to(watchRef.current.scale, {
                x: baseScale * (isMobile ? 0.65 : 0.85),
                y: baseScale * (isMobile ? 0.65 : 0.85),
                z: baseScale * (isMobile ? 0.65 : 0.85),
                ease: 'power1.inOut'
            }, 0)

            // --- 3. FEATURES SECTION (Pinned Scrolling) ---
            const featuresTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#features-section',
                    start: 'top top',
                    end: 'bottom bottom', // triggers across the pinned scroll distance
                    scrub: 1.5
                }
            })

            // Watch rotates slowly on Y axis, zooms in slightly, light intensifies
            featuresTl.to(watchRef.current.rotation, { y: 0.4 + 0.6 }, 0)
            featuresTl.to(watchRef.current.scale, {
                x: baseScale * (isMobile ? 0.75 : 0.95),
                y: baseScale * (isMobile ? 0.75 : 0.95),
                z: baseScale * (isMobile ? 0.75 : 0.95)
            }, 0)
            if (dirLightRef.current) {
                featuresTl.to(dirLightRef.current, { intensity: 2.2 }, 0)
            }

            // Feature text reveal staggering
            const featureItems = gsap.utils.toArray('.feature-item')
            featureItems.forEach((item, i) => {
                const itemTl = gsap.timeline()
                itemTl.to(item, {
                    y: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 1,
                    ease: 'power1.out'
                })
                itemTl.to(item, {
                    opacity: 0.5,
                    filter: 'blur(2px)',
                    duration: 1,
                    ease: 'power1.in'
                }, "+=1") // fade out after being read

                // Stagger these over the main progress
                featuresTl.add(itemTl, i * (featuresTl.duration() / featureItems.length))
            })

            // --- 4. SPECS SECTION (Section 3) ---
            const specsTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#specs-section',
                    start: 'top bottom', // transition starts
                    end: 'top top',
                    scrub: 1.5
                }
            })

            // Background shifts
            specsTl.to('body', { backgroundColor: '#0a0015' }, 0)

            // Watch rotates 360, moves to center, returns to original scale
            specsTl.to(watchRef.current.position, { x: 0 }, 0)
            specsTl.to(watchRef.current.scale, { x: baseScale, y: baseScale, z: baseScale }, 0)
            // Math.PI * 2 = 360 degrees. Plus offset.
            specsTl.to(watchRef.current.rotation, { x: 0, y: Math.PI * 2 + 0.4, z: 0 }, 0)

            const specsScrollTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#specs-section',
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.5
                }
            })

            // Neon glow point light increases
            if (neonLightRef.current) {
                specsScrollTl.to(neonLightRef.current, { intensity: 5 }, 0)
            }
            specsScrollTl.to('.parallax-bg', { opacity: 0.3, y: '30%' }, 0)

            // Spec Items Fade in
            const specItems = gsap.utils.toArray('.spec-item')
            specItems.forEach((item, i) => {
                specsScrollTl.to(item, {
                    y: 0,
                    opacity: 1,
                    duration: 1
                }, i * 0.2)
            })

        })

        // Cleanup function
        return () => mm.revert()
    }, [isLoaded])

    return (
        <div ref={appContainerRef} className="relative w-full">
            <Loader />

            {/* Background Ambience Overlays */}
            <div className="bg-grain"></div>
            <div className="glow-bg-1"></div>
            <div className="glow-bg-2"></div>

            {/* Persistent 3D Canvas */}
            <div id="canvas-container">
                <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                    <Scene watchRef={watchRef} onLoaded={handleModelLoaded} />
                </Canvas>
            </div>

            {/* HTML Content Overlay */}
            <HeroSection />
            <FeaturesSection />
            <SpecsSection />
        </div>
    )
}
