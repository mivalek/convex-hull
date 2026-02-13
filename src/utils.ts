import type { Vector2 } from "three";

export function computeHull(points: Vector2[]) {
  if (points.length < 3) return null;

  /// GRAHAM SCAN
  const hull: Array<Vector2> = [];
  // find point with min Y (min X if ties)
  let sortedPts = points.toSorted(([ax, ay], [bx, by]) =>
    ay === by ? ax - bx : ay - by,
  );

  // sort points by polar angle between p and horizontal through minYPoint
  const ref = sortedPts[0].clone();
  hull.push(ref);
  sortedPts = sortedPts.slice(1).toSorted((a, b) => {
    const thetaA = a.clone().sub(ref).angle();
    const thetaB = b.clone().sub(ref).angle();
    const thetaDiff = thetaA - thetaB;
    return thetaDiff === 0 ? b.length() - a.length() : thetaDiff;
  });

  for (const p of sortedPts) {
    while (hull.length > 1) {
      const nextToTop = hull.at(-2)!;
      const top = hull.at(-1)!;
      const crossProd = top
        .clone()
        .sub(nextToTop)
        .cross(p.clone().sub(nextToTop));
      // remove top of the stack if it's a right turn from nextToTop - top - p
      if (crossProd > 0) break;
      hull.pop();
    }
    // add p if it's a left turn
    hull.push(p);
  }
  return hull;
}
