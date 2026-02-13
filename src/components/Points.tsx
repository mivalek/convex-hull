import { Instance, Instances } from "@react-three/drei";
import { useEffect, useRef, type RefObject } from "react";
import { InstancedMesh, MeshStandardMaterial } from "three";
import { useStore } from "zustand";
import { store } from "../store";
import { invalidate } from "@react-three/fiber";
import { COLORS } from "../constants";

function Points({
  instanceRef,
  draggedId,
}: {
  instanceRef: RefObject<InstancedMesh>;
  draggedId: RefObject<number | null>;
}) {
  const { points, remove } = useStore(store);
  const ptrDown = useRef(false);
  const hoveredId = useRef<number | null>(null);

  useEffect(() => {
    if (!instanceRef.current) return;
    for (let i = 0; i < points.length; i++) {
      const { x, y } = points[i];
      instanceRef.current.children[i].position.set(x, y, 0);
      instanceRef.current.children[i].updateMatrix();
      const material = instanceRef.current.children[
        i
      ] as unknown as MeshStandardMaterial;
      material.color.set(COLORS.point.default);
    }
  }, [points, instanceRef]);

  return (
    <group onPointerDown={(e) => e.stopPropagation()}>
      <Instances ref={instanceRef}>
        <sphereGeometry args={[0.07, 8, 8]}></sphereGeometry>
        <meshBasicMaterial />
        {Array.from({ length: points.length }).map((_, i) => (
          <Instance
            key={i}
            onClick={() =>
              draggedId.current ? (draggedId.current = null) : remove(i)
            }
            onPointerDown={() => (ptrDown.current = true)}
            onPointerUp={() => (ptrDown.current = false)}
            onPointerMove={(e) => {
              if (draggedId.current) return;
              e.stopPropagation();
              if (ptrDown.current) {
                draggedId.current = i;
              }
            }}
            onPointerEnter={(e) => {
              if (draggedId.current) return;
              e.stopPropagation();
              hoveredId.current = i;

              const material = instanceRef.current.children[
                i
              ] as unknown as MeshStandardMaterial;
              material.color.set(COLORS.point.hover);
              invalidate();
            }}
            onPointerLeave={() => {
              hoveredId.current = null;
              if (draggedId.current) return;
              const material = instanceRef.current.children[
                i
              ] as unknown as MeshStandardMaterial;
              material.color.set(COLORS.point.default);
              invalidate();
            }}
          />
        ))}
      </Instances>
    </group>
  );
}

export default Points;
