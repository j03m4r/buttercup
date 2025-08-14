"use client";
import { useFrame } from "@react-three/fiber";
import { useState, useRef } from "react";
import { Book } from "@/components/magazine/Book";
import { easing } from "maath";
import * as THREE from "three";

// Interactive Book wrapper component
const InteractiveBook = ({ page, onBookClick }: { page: number; onBookClick: () => void }) => {
    const bookRef = useRef<THREE.Group>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const lightRef = useRef<THREE.PointLight>(null);
    
    // Update isOpen when page changes
    useState(() => {
        setIsOpen(page > 0);
    }, [page]);

    useFrame((state, delta) => {
        if (!bookRef.current || !lightRef.current) return;

        // Animate book position and rotation
        const targetPosition = isOpen ? [0, 0, 0] : [0, 0, 0]; // Keep centered
        const targetRotation = isOpen ? [-Math.PI / 2, 0, 0] : [0, -Math.PI / 2, 0]; // Closed: flat, Open: readable angle

        // Smooth position animation
        easing.damp3(bookRef.current.position, targetPosition, 0.5, delta);
        
        // Smooth rotation animation  
        easing.damp3(bookRef.current.rotation, targetRotation, 0.5, delta);

        // Hover light effect
        const targetIntensity = isHovered && !isOpen ? 0.8 : 0;
        const targetLightPosition = isHovered ? [0, 2, 2] : [0, 1, 1];
        
        easing.damp(lightRef.current, "intensity", targetIntensity, 0.3, delta);
        easing.damp3(lightRef.current.position, targetLightPosition, 0.3, delta);
    });

    const handlePointerEnter = () => {
        if (!isOpen) {
            setIsHovered(true);
            document.body.style.cursor = 'pointer';
        }
    };

    const handlePointerLeave = () => {
        setIsHovered(false);
        document.body.style.cursor = 'default';
    };

    const handleClick = () => {
        if (!isOpen) {
            onBookClick();
            setIsHovered(false);
            document.body.style.cursor = 'default';
        }
    };

    return (
        <group>
            {/* Hover spotlight */}
            <pointLight 
                ref={lightRef}
                position={[0, 1, 1]} 
                intensity={0}
                color="#ffffff"
                distance={10}
                decay={2}
                castShadow
            />
            
            {/* Book with interaction */}
            <group 
                ref={bookRef}
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onClick={handleClick}
                rotation-y={isOpen ? -Math.PI / 2 : 0}
            >
                <Book page={page} />
                
                {/* Invisible interaction mesh for better click detection when closed */}
                {!isOpen && (
                    <mesh visible={false}>
                        <boxGeometry args={[1.3, 1.8, 0.2]} />
                        <meshBasicMaterial />
                    </mesh>
                )}
            </group>
        </group>
    );
};
