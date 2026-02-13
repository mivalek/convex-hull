import { MeshDiscardMaterial, Plane } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import {
  DoubleSide,
  Shape,
  ShapeGeometry,
  Vector2,
  type InstancedMesh,
  type Mesh,
} from "three";
import { useStore } from "zustand";
import { store } from "../store";
import { computeHull } from "../utils";

function DragPlane({
  instanceRef,
  meshRef,
  draggedId,
}: {
  instanceRef: RefObject<InstancedMesh>;
  meshRef: RefObject<Mesh>;
  draggedId: RefObject<number | null>;
}) {
  const { add, move } = useStore(store);
  const planeRef = useRef<Mesh>(null);
  const shapeRef = useRef(new Shape());
  const { invalidate } = useThree();
  return (
    <Plane
      ref={planeRef}
      args={[1000, 1000]}
      onPointerDown={(e) => {
        const { x, y } = e.point;
        add(new Vector2(x, y));
      }}
      onPointerMove={(e) => {
        if (!draggedId.current) return;
        const { x, y } = e.point;
        const instance = instanceRef.current.children[draggedId.current];
        if (!instance) return;
        instance.position.set(x, y, 0);
        instance.updateMatrix();
        instanceRef.current.updateMatrix();

        // convex hull
        const points = instanceRef.current.children.map((c) => {
          const { x, y } = c.position;
          return new Vector2(x, y);
        });
        const hull = computeHull(points);

        if (!hull) return;

        const shape = shapeRef.current;
        shape.curves = []; // clear existing
        shape.moveTo(hull[0].x, hull[0].y);
        hull.slice(1).forEach(({ x, y }) => shape.lineTo(x, y));
        shape.closePath();

        meshRef.current.geometry.dispose();
        meshRef.current.geometry = new ShapeGeometry(shape);

        invalidate();
      }}
      onPointerUp={(e) => {
        if (!draggedId.current) return;
        const { x, y } = e.point;
        move(draggedId.current!, new Vector2(x, y));
      }}
    >
      <MeshDiscardMaterial side={DoubleSide} />
    </Plane>
  );
}

export default DragPlane;
