// All of Sandeep's details live here. Change them once and the whole site updates.
export const business = {
  name: "Sandeep Kumar",
  phone: "8683861402",
  phonePretty: "86838 61402",
  phoneLink: "tel:+918683861402",
  whatsappNumber: "918683861402",
  city: "Sirsa",
  state: "Haryana",
  hours: "7 AM to 10 PM",
  opens: "07:00",
  closes: "22:00",
};

export function whatsappLink(message = "Hi Sandeep, I need an electrician.") {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// `label` is the short name in the menu, `title` heads the card, `tone` is its colour.
export const services = [
  { id: "wiring", tone: "#ff8f6b", label: "Wiring", title: "House wiring", text: "New wiring, old wiring replaced, and extra points added where you need them.", jobs: ["New wiring", "Rewiring", "Extra sockets and switches"] },
  { id: "fan", tone: "#ffb347", label: "Fan", title: "Fan repair and fitting", text: "For a fan that is slow, noisy, wobbling or not starting at all.", jobs: ["Fan not starting", "Slow or noisy fan", "New fan fitting"] },
  { id: "light", tone: "#ffd23f", label: "Lights", title: "Light repair and fitting", text: "Lights that flicker or stay dead, and new fittings put up properly.", jobs: ["Flickering lights", "New light fitting", "Switch and holder repair"] },
  { id: "mcb", tone: "#ff6b5e", label: "MCB", title: "MCB and fuse board", text: "When the breaker keeps tripping, the cause gets found before the part gets changed.", jobs: ["MCB keeps tripping", "MCB replacement", "Board fitting"] },
  { id: "inverter", tone: "#4be08d", label: "Inverter", title: "Inverter connection", text: "Inverter and battery connected so the right rooms stay on in a power cut.", jobs: ["New connection", "Backup not working", "Inverter wiring"] },
  { id: "geyser", tone: "#ff8a5c", label: "Geyser", title: "Geyser fitting and repair", text: "Safe power point, proper earthing, and repair when the water stays cold.", jobs: ["New geyser fitting", "Not heating", "Geyser power point"] },
  { id: "ac", tone: "#6fe0ff", label: "AC point", title: "AC power point", text: "A dedicated point for your AC, with wire and MCB to suit its load.", jobs: ["New AC point", "Point heating up", "Separate MCB for AC"] },
  { id: "motor", tone: "#6da8ff", label: "Motor", title: "Water motor", text: "Motor connections, starters and faults, so the tank fills again.", jobs: ["Motor not starting", "Starter connection", "Motor wiring"] },
  { id: "cctv", tone: "#8fc7ff", label: "CCTV", title: "CCTV cameras", text: "Cameras put up and wired for homes, shops, offices and factories.", jobs: ["New camera fitting", "Camera wiring", "Camera not working"] },
  { id: "solar", tone: "#ffc93c", label: "Solar", title: "Solar panels", text: "Solar panel wiring and connections for your roof.", jobs: ["Panel wiring", "Solar connection", "Fault checking"] },
  { id: "house", tone: "#ffb02e", label: "Full house", title: "Complete house fitting", text: "The whole electrical job for a new or renovated house, from pipes in the wall to the last switch.", jobs: ["Pipes and wiring", "Boards and switches", "Fans, lights and points"] },
  { id: "other", tone: "#ffd23f", label: "Other", title: "Something else electrical", text: "Not in this list? Describe the problem and Sandeep will tell you if he can fix it.", jobs: ["Power gone in one room", "Socket not working", "Not sure what is wrong"] },
];

export const faqs = [
  { q: "How much will it cost?", a: "The rate depends on the work: what needs doing and how much of it. Tell Sandeep about the job and agree the rate before he starts." },
  { q: "Do I have to buy the material?", a: "Either way works. Buy it yourself, or ask Sandeep to bring it." },
  { q: "Is the work guaranteed?", a: "Yes, Sandeep guarantees his work. Ask him what the guarantee covers for your job before he starts." },
  { q: "Can he handle a big job?", a: "Yes. He comes alone for small work and brings a team when the job needs more hands." },
  { q: "Which places does he work in?", a: "Homes, shops, offices and factories. He is based in Sirsa, Haryana. If you are outside the city, call to check." },
  { q: "How can I pay?", a: "Cash or online, whichever suits you." },
  { q: "Which languages does he speak?", a: "Hindi is best. He understands Punjabi too." },
];
