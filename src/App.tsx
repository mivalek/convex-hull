import { useRef } from "react";
import "./App.css";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { InstancedMesh, Mesh } from "three";
import Points from "./components/Points";
import ConvexHull from "./components/ConvexHull";
import DragPlane from "./components/DragPlane";

function App() {
  const draggedId = useRef<number | null>(null);

  const instanceRef = useRef<InstancedMesh>(null!);
  const meshRef = useRef<Mesh>(null!);

  return (
    <div id="canvas-container">
      <div id="instruction">
        <h1>Convex hull (Graham scan)</h1>
        <p>Click to add/remove points. Drag to move around</p>
      </div>
      <Canvas frameloop="demand">
        <PerspectiveCamera position={[0, 0, 10]} makeDefault />
        <ambientLight intensity={1} />
        <DragPlane
          instanceRef={instanceRef}
          meshRef={meshRef}
          draggedId={draggedId}
        />
        <ConvexHull meshRef={meshRef} />
        <Points instanceRef={instanceRef} draggedId={draggedId} />
      </Canvas>
    </div>
  );
}

export default App;
