// Shared between the page (scroll, switch) and the 3D scene. It changes every
// frame, so it lives outside React to avoid re-rendering.
export const stage = { progress: 0, power: false, powerAt: 0, pointerX: 0, pointerY: 0, calm: false };

export const ROOMS = ["utility", "living", "kitchen", "bath", "bedroom", "site", "outside", "roof"];
export const levels = Object.fromEntries(ROOMS.map((room) => [room, 0]));

// Where the camera goes for each stop. `w` and `h` are how much of the scene
// must fit on screen, so the framing works on any screen shape.
export const STOPS = [
  { id: "home", target: [0, 3, 0], from: [-0.42, 0.3, 1], w: 14.2, h: 8.6 },
  { id: "fan", room: "living", target: [-2.5, 1.45, -0.2], from: [0.3, 0.12, 1], w: 4.8, h: 3.4 },
  { id: "mcb", room: "utility", target: [0.5, 1.75, -1.4], from: [0.12, 0.06, 1], w: 2.1, h: 1.9 },
  { id: "inverter", room: "utility", target: [0.5, 0.7, -0.9], from: [-0.16, 0.24, 1], w: 2.3, h: 1.9 },
  { id: "light", room: "kitchen", target: [3, 1.45, -0.3], from: [-0.22, 0.1, 1], w: 3.7, h: 3.1 },
  { id: "motor", room: "outside", target: [5.75, 0.75, 1], from: [0.55, 0.35, 1], w: 3.2, h: 2.6 },
  { id: "cctv", room: "outside", target: [5, 4.75, 1.7], from: [0.75, 0.06, 1], w: 3, h: 2.4 },
  { id: "wiring", room: "site", target: [3, 4.05, -0.4], from: [-0.2, 0.08, 1], w: 3.8, h: 3 },
  { id: "geyser", room: "bath", target: [0.5, 4.15, -0.7], from: [0.14, 0.05, 1], w: 2.5, h: 2.7 },
  { id: "ac", room: "bedroom", target: [-2.5, 4.05, -0.4], from: [0.28, 0.1, 1], w: 4.6, h: 3.1 },
  { id: "solar", room: "roof", target: [-1.7, 6.1, -0.2], from: [-0.4, 0.55, 1], w: 5.6, h: 3.4 },
  { id: "house", target: [0, 3, 0], from: [0.55, 0.42, 1], w: 14.2, h: 9 },
];
