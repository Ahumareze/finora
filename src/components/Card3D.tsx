import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CardModel() {
  const { scene } = useGLTF("/models/credit_card.glb");
  const modelRef = useRef<any>();

  useEffect(() => {
    if (!modelRef.current) return;

    gsap.to(modelRef.current.rotation, {
      y: -0.5,
      z: 1,
      x: 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: "#card-section",   // the container that holds the canvas
        start: "top center",        // when top of trigger hits center of viewport
        end: "bottom top",          // when bottom of trigger hits top of viewport
        scrub: true,                // smooth scrubbing
      },
    });
  }, []);

  return (
    <primitive
      ref={modelRef}
      object={scene}
      scale={0.25}
      rotation={[4.5, 0, 5]}
      position={[0, 1.5, 0]}
    />
  );
}

export default function Card3D() {
  return (
    <div id="card-section" className="w-screen h-[800px] mx-auto">
      <Canvas camera={{ position: [0, 0, 6], fov: 35 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[2, 2, 5]} intensity={1} />
        <CardModel />
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
