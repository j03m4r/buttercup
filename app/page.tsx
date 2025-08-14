"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { Book } from "@/components/magazine/Book";
import { Environment, Float } from "@react-three/drei";
import Link from "next/link";

export default function Home() {
    const [page, setPage] = useState(0);
    const [textColor, setTextColor] = useState("");
    const [bgColor, setBgColor] = useState("");

    const handleLogoEnter = () => {
        const colorOptions = ["text-bcred", "text-bcyellow", "text-bcpurple", "text-bccyan"];
        const bgCompliment: {[textColor: string]: string} = {
            "text-bcred": "bg-bcyellow",
            "text-bccyan": "bg-bcred",
            "text-bcpurple": "bg-bccyan",
            "text-bcyellow": "bg-bcpurple"
        }
        const randomIndex = Math.floor(Math.random() * colorOptions.length);
        const chosenColor = colorOptions[randomIndex];
        setTextColor(chosenColor);
        setBgColor(bgCompliment[chosenColor])
    }

    const handleLogoLeave = () => {
        setTextColor("color-black");
        setBgColor("bg-offwhite");
    }

    return (
        <div className={`relative flex h-full flex-col w-full ${textColor} ${bgColor} transition-all duration-300 ease-in-out`}>
            <p className="fixed bottom-[.5rem] right-[1rem]">(scroll)</p>
            <Link href="/" onPointerEnter={() => handleLogoEnter()} onPointerLeave={() => handleLogoLeave()} className="uppercase z-50 font-bold text-4xl fixed left-[1rem] top-[.5rem]">Buttercup</Link>
            <Link href="/" className="group z-30 mix-blend-difference flex font-bold absolute text-[10em] left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <h1 className="group-hover:underline z-30">I</h1>
                <h1 className="group-hover:underline z-30">S</h1>
                <h1 className="group-hover:underline z-10">S</h1>
                <h1 className="group-hover:underline z-30">U</h1>
                <h1 className="group-hover:underline z-10">E</h1>
                <h1 className="group-hover:underline ml-[1rem]">1</h1>
            </Link>
            <div className="min-h-screen z-20">
                <Canvas shadows camera={{ position: [-0.5, 1, 3], fov: 45 }} gl={{ alpha: true }}
                    style={{ background: 'transparent' }}>
                    <group position-y={0}>
                        <Suspense fallback={null}>
                            <>
                                <Float rotation-x={-Math.PI / 4} speed={1} floatIntensity={0.5} rotationIntensity={1}>
                                    <Book page={page} setPage={setPage} />
                                </Float>
                                <directionalLight position={[2, 5, 2]} intensity={0.5} castShadow shadow-mapSize-width={2048}
                                    shadow-mapSize-height={2048} shadow-bias={-0.0001} />
                                <ambientLight intensity={0.3} />
                                <Environment preset="warehouse" background={false} />
                            </>
                        </Suspense>
                    </group>
                </Canvas>
            </div>
            <div className="min-h-[100vh] bg-inherit">
            asdf
            </div>
            <Link href="/" className="group flex justify-between w-full uppercase bg-inherit">
                <h1 className="font-bold text-[10em] group-hover:underline">Buy</h1>
                <h1 className="font-bold text-[10em] group-hover:underline">issue</h1>
                <h1 className="font-bold text-[10em] group-hover:underline">001</h1>
            </Link>
        </div>
    );
}
