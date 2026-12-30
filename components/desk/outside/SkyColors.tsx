/** Gradients shared by the clouds, the stars and the shooting stars. */
export default function SkyColors() {
  return (
    <defs>
      <linearGradient id="meteor-trail" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#fffbe8" />
        <stop offset="1" stopColor="#bfeadf" stopOpacity="0" />
      </linearGradient>
      <Glow id="glow-night" color="#93a0d8" />
      <Glow id="glow-sunset" color="#ffd0a0" />
      <Glow id="glow-day" color="#ffffff" />
    </defs>
  );
}

function Glow({ id, color }: { id: string; color: string }) {
  return (
    <radialGradient id={id}>
      <stop offset="0" stopColor={color} />
      <stop offset=".55" stopColor={color} stopOpacity=".5" />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  );
}
