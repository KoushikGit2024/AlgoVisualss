import type { GraphNode, GraphEdge } from "./Graph";

export const NODE_R = 22;

export interface Vec {
  x: number;
  y: number;
}

export function runForceLayout(
  nodes: GraphNode[],
  edges: GraphEdge[],
  width: number,
  height: number,
): Record<string, Vec> {
  const pos: Record<string, Vec> = {};
  if (nodes.length === 0) return pos;

  const cx = width / 2;
  const cy = height / 2;

  if (nodes.length === 1) {
    pos[nodes[0].id] = { x: cx, y: cy };
    return pos;
  }

  nodes.forEach((node, i) => {
    const angle = (2 * Math.PI * i) / nodes.length;
    pos[node.id] = {
      x: cx + Math.cos(angle) * (width * 0.2),
      y: cy + Math.sin(angle) * (height * 0.2),
    };
  });

  const getRadius = (n: GraphNode) => {
    if (typeof n.label === "object") {
      // Estimate size based on object depth/keys roughly.
      // 150 gives plenty of room for nested structs like Location->Address.
      return 150;
    }
    return NODE_R;
  };
  let maxRadius = NODE_R;
  nodes.forEach((n) => {
    maxRadius = Math.max(maxRadius, getRadius(n));
  });

  const area = width * height;
  // Enforce a minimum equilibrium distance (k) so edges always have breathing room
  const k = Math.max(Math.sqrt(area / Math.max(nodes.length, 1)) * 0.8, maxRadius * 5.5);
  let temperature = width / 8;
  const iterations = 180;
  const PADDING = maxRadius + 12;

  for (let iter = 0; iter < iterations; iter++) {
    const disp: Record<string, Vec> = {};
    for (const n of nodes) disp[n.id] = { x: 0, y: 0 };

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const u = nodes[i].id;
        const v = nodes[j].id;
        const dx = pos[u].x - pos[v].x;
        const dy = pos[u].y - pos[v].y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist === 0) dist = 0.01;

        const radiusU = getRadius(nodes[i]);
        const radiusV = getRadius(nodes[j]);
        const combinedR = radiusU + radiusV;

        let force = (k * k) / dist;
        // Strong collision penalty if nodes get too close to guarantee they never cover each other
        if (dist < combinedR * 2) {
          force += (combinedR * 2 - dist) * 100;
        }

        const dispX = (dx / dist) * force;
        const dispY = (dy / dist) * force;

        disp[u].x += dispX;
        disp[u].y += dispY;
        disp[v].x -= dispX;
        disp[v].y -= dispY;
      }
    }

    for (const e of edges) {
      const u = e.source;
      const v = e.target;
      if (!pos[u] || !pos[v]) continue;

      const dx = pos[v].x - pos[u].x;
      const dy = pos[v].y - pos[u].y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist === 0) dist = 0.01;

      const force = (dist * dist) / k;
      const dispX = (dx / dist) * force;
      const dispY = (dy / dist) * force;

      disp[u].x += dispX;
      disp[u].y += dispY;
      disp[v].x -= dispX;
      disp[v].y -= dispY;
    }

    for (const n of nodes) {
      const u = n.id;
      const dx = cx - pos[u].x;
      const dy = cy - pos[u].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0) {
        disp[u].x += (dx / dist) * (dist * 0.05);
        disp[u].y += (dy / dist) * (dist * 0.05);
      }
    }

    for (const n of nodes) {
      const u = n.id;
      const dLen = Math.sqrt(disp[u].x * disp[u].x + disp[u].y * disp[u].y);
      if (dLen > 0) {
        const limitedDist = Math.min(dLen, temperature);
        pos[u].x += (disp[u].x / dLen) * limitedDist;
        pos[u].y += (disp[u].y / dLen) * limitedDist;
      }

      pos[u].x = Math.max(PADDING, Math.min(width - PADDING, pos[u].x));
      pos[u].y = Math.max(PADDING, Math.min(height - PADDING, pos[u].y));
    }

    temperature *= 0.95;
  }

  return pos;
}
