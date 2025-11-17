import React, { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Capsule } from '@react-three/drei';
import { MathUtils, CanvasTexture } from 'three'; 

/**
 * @param {string} color1 
 * @param {string} color2 
 * @returns {CanvasTexture}
 */
function createHalfTexture(color1, color2) {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 2; 
  const ctx = canvas.getContext('2d');
  
  // Top half - White
  ctx.fillStyle = color1;
  ctx.fillRect(0, 0, 1, 1);
  
  // Bottom half - Blue
  ctx.fillStyle = color2;
  ctx.fillRect(0, 1, 1, 1);
  
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Component for the small raining capsules
function RainingCapsule(props) {
  const ref = useRef();
  const { initialPos, speed, factor, boundaries, texture } = props; 

  useFrame((state) => {
    const { clock } = state;
    const time = clock.getElapsedTime() * speed;
    const y_range = boundaries.top - boundaries.bottom;
    const y_pos = boundaries.top - ((time + initialPos[1]) % y_range);
    const x_pos = initialPos[0] + Math.sin((time / speed) + factor * 10) * 0.5;
    const z_pos = initialPos[2] + Math.cos((time / speed) + factor * 10) * 0.5;

    ref.current.position.set(x_pos, y_pos, z_pos);
    ref.current.rotation.x = time * 0.5;
    ref.current.rotation.y = time * 0.3;
  });

  return (
    <Capsule ref={ref} position={initialPos} {...props}>
      <meshStandardMaterial
        map={texture} 
        metalness={0.6}     
        roughness={0.2}      
        clearcoat={0.5}       
        clearcoatRoughness={0.1} 
        transparent={true}
        opacity={0.8}        
      />
    </Capsule>
  );
}

// Main component that groups all 3D objects
function Hero3DObject() {
  const groupRef = useRef();
  const { viewport } = useThree();

  const { blueWhiteTexture } = useMemo(() => {
    const blueWhiteTexture = createHalfTexture("#ffffff", "#3b82f6"); 
    return { blueWhiteTexture };
  }, []);


  useFrame((state) => {
    if (groupRef.current) {
      const targetX = state.mouse.y * 0.5;
      const targetY = state.mouse.x * 0.5;
      groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.02);
    }
  });

  const count = 200;
  
  const boundaries = {
    top: viewport.height / 2 + 5,
    bottom: -viewport.height / 2 - 5,
    width: viewport.width + 5,
    height: (viewport.height + 10)
  };

  const [randomValues] = useState(() => {
    return Array.from({ length: count }, () => ({
      speed: Math.random(),
      factor: Math.random(),
      scale: Math.random(),
      posX: Math.random(),
      posY: Math.random(),
      posZ: Math.random(),
    }));
  });

  const capsules = randomValues.map((rand) => {
    const speed = rand.speed * 2 + 1;
    const factor = rand.factor * 10;
    const scale = rand.scale * 0.5 + 0.2;

    const initialPos = [
      (rand.posX - 0.5) * boundaries.width,
      (rand.posY - 0.5) * boundaries.height * 1.5,
      (rand.posZ - 0.5) * 10
    ];

    return {
      key: `capsule_${rand.factor}`,
      args: [0.2, 0.5, 8, 16], 
      scale: scale,
      texture: blueWhiteTexture, 
      speed: speed,
      factor: factor,
      initialPos: initialPos,
      boundaries: boundaries,
    };
  });

  return (
    <>
      <group ref={groupRef} position={[0, 0, 0]}>
        {capsules.map((props) => (
          <RainingCapsule key={props.key} {...props} />
        ))}
      </group>
    </>
  );
}

export default Hero3DObject;