import React, { useLayoutEffect, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function WatchModel({ watchRef, onLoaded }) {
    const { scene } = useGLTF('/apple_watch_ultra_2.glb')
    const innerRef = useRef()
    const hasNormalized = useRef(false)

    useLayoutEffect(() => {
        if (hasNormalized.current) return;

        // Auto-detect bounding box ignoring cameras/lights
        const box = new THREE.Box3()
        box.makeEmpty()

        scene.position.set(0, 0, 0)
        scene.scale.setScalar(1)
        scene.updateMatrixWorld(true)

        scene.traverse((child) => {
            if (child.isMesh) {
                if (!child.geometry.boundingBox) {
                    child.geometry.computeBoundingBox()
                }
                const childBox = child.geometry.boundingBox.clone()
                childBox.applyMatrix4(child.matrixWorld)
                box.union(childBox)
            }
        })

        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)

        const cameraDistance = 6
        const fov = 45 * (Math.PI / 180)
        const visibleHeight = 2 * Math.tan(fov / 2) * cameraDistance

        // Make model occupy ~30% of screen height
        const targetSize = visibleHeight * 0.3
        const scale = maxDim > 0 ? targetSize / maxDim : 1

        // Center the model so its origin is precisely at [0,0,0]
        const center = box.getCenter(new THREE.Vector3())
        scene.position.copy(center).multiplyScalar(-1)

        // Enable shadows for all meshes
        scene.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true
                child.receiveShadow = true
            }
        })

        // Apply scale initially so it renders correctly even before GSAP takes over!
        if (watchRef && watchRef.current) {
            watchRef.current.scale.setScalar(scale)
        }

        hasNormalized.current = true;

        if (onLoaded) {
            // Pass the computed scale to onLoaded
            setTimeout(() => onLoaded(scale), 50)
        }
    }, [scene, onLoaded, watchRef])

    useFrame((state) => {
        if (innerRef.current) {
            // Subtle floating idle animation (Y oscillation ±0.05 units, 2s loop)
            innerRef.current.position.y = Math.sin(state.clock.elapsedTime * Math.PI) * 0.05
            innerRef.current.rotation.y = Math.sin(state.clock.elapsedTime * Math.PI * 0.5) * 0.02
        }
    })

    return (
        <group ref={watchRef} dispose={null}>
            {/* 
        watchRef is for GSAP animations (position, rotation, scale).
        innerRef is for the continuous idle float animation.
        There is NO normalizedGroupRef to prevent double scaling.
      */}
            <group ref={innerRef}>
                <primitive object={scene} />
            </group>
        </group>
    )
}

useGLTF.preload('/apple_watch_ultra_2.glb')
