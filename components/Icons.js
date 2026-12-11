const ICONS = {
  bed: "🛏️", snow: "❄️", tv: "📺", wifi: "📶", fridge: "🧊", bath: "🚿",
  coffee: "☕", car: "🚗", clock: "🕐", sofa: "🛋️", shield: "🛡️", smile: "😊",
};
export default function Icon({ name }) {
  return <span aria-hidden="true">{ICONS[name] || "✦"}</span>;
}
