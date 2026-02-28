import React from 'react'
import { Environment, SoftShadows } from '@react-three/drei'
import { WatchModel } from './WatchModel'

// Export a light ref so GSAP can animate the neon glow intensity in Specs Section
export const neonLightRef = React.createRef()
export const dirLightRef = React.createRef()

export function Scene({ watchRef, onLoaded }) {
    return (
        <>
            <SoftShadows size={20} samples={16} focus={0.5} />
            <Environment preset="city" />

            <ambientLight intensity={0.3} />

            {/* Directional light — intensity: 1.5, position: [5, 5, 5] -> increases to 2.2 in Section 2 */}
            <directionalLight
                ref={dirLightRef}
                position={[5, 5, 5]}
                intensity={1.0}
                castShadow
                shadow-mapSize={1024}
            />

            {/* Rim light — intensity: 0.8, color: #3b82f6, position: [-5, 2, -3] */}
            <spotLight
                position={[-5, 2, -3]}
                intensity={0.8}
                color="#3b82f6"
                penumbra={1}
                castShadow
            />

            {/* Neon glow point light behind watch, color: #7c3aed, intensity increases with scroll in Section 3 */}
            <pointLight
                ref={neonLightRef}
                position={[0, 0, -2]}
                intensity={0}
                color="#7c3aed"
                distance={20}
            />

            <WatchModel watchRef={watchRef} onLoaded={onLoaded} />
        </>
    )
}
