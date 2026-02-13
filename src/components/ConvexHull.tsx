import { useMemo, type RefObject } from "react";
import { Mesh, Shape } from "three";
import { computeHull } from "../utils";
import { useStore } from "zustand";
import { store } from "../store";
import { COLORS } from "../constants";

function ConvexHull({ meshRef }: { meshRef: RefObject<Mesh> }) {
  const { points } = useStore(store);

  const shape = useMemo(() => {
    const shape = new Shape();
    const hull = computeHull(points);
    if (!hull) return shape;
    const { x, y } = hull[0];
    shape.moveTo(x, y);
    hull.slice(1).forEach(({ x, y }) => shape.lineTo(x, y));
    shape.closePath();
    return shape;
  }, [points]);

  return (
    <mesh ref={meshRef}>
      <shapeGeometry args={[shape]} />
      <meshBasicMaterial color={COLORS.hull} transparent opacity={0.8} />
    </mesh>
  );
}

export default ConvexHull;
