import { useGLTF, useAnimations } from '@react-three/drei'
import { useEffect, useRef } from 'react'

//handle model loading and rendering
const Model = ({modelPath,position = [0,0,0],scale = 1 , animationName}) => {
    const {scene,animations} = useGLTF(modelPath)
    const {actions} = useAnimations(animations, scene)
    const modelRef = useRef()

    // Log available animations
    useEffect(() => {
        console.log(`Animations for ${modelPath}:`, animations.map(a => a.name))
        console.log(`Available actions:`, Object.keys(actions))
    }, [animations, actions, modelPath])

    useEffect(() => {
        scene.traverse((child) => {
            if (child.isMesh && child.material){
                child.material.needsUpdate = true
                child.material.envMapIntensity = 1
                //Enable shadows for this mesh
                child.castShadow = true
                child.receiveShadow = true
            }
        })
    }, [scene])

    useEffect(() => {
        //play animation
        if(animationName && actions[animationName]){
            actions[animationName].play()
            return () => {
                actions[animationName].stop()
            }
        }
    }, [animationName, actions])

  return (
    <primitive
      ref={modelRef}
      object = {scene}
      position = {position}
      scale = {scale}
      castShadow
      receiveShadow
    />
  )
}

export default Model