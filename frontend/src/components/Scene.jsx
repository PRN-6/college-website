import { Canvas } from "@react-three/fiber"
import { Environment, OrbitControls, Stars } from "@react-three/drei"
import Model from "./Model"

const Scene = () => {
  return (
    <Canvas camera={{position: [0,1,8],fov:50}}>
        <ambientLight intensity={0.5} />
        <directionalLight 
            position={[10,10,5]} 
            intensity={1} 
            castShadow
            shadow-mapSize-width={2048}  // Higher quality shadows
            shadow-mapSize-height={2048}
        />

        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade/>
        
        <Environment preset="night" />

        {/* Add a ground plane to receive shadows */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -8, 0]} receiveShadow>
            <planeGeometry args={[100, 100]} />
            <shadowMaterial transparent opacity={0.3} />
        </mesh>
        
        <Model
        modelPath="/models/astro.glb"
        position={[0,-9.8,0]}
        scale={4}
        animationName="idle"
        />
{/* 
        <Model
        modelPath="/models/blackhole.glb"
        position={[0,0, 0]}
        scale={1}
        animationName="Take 001"
        /> */}
        
        <OrbitControls />
    </Canvas>
  )
}

export default Scene