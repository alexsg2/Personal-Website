/** Faint clouds and stars on a clear night. */
export default function ClearNightSky() {
  return (
    <>
      <ellipse cx="560" cy="104" rx="120" ry="9" fill="url(#glow-night)" opacity=".20" />
      <ellipse style={{ animationDelay: '-30s' }} cx="760" cy="70" rx="150" ry="11" fill="url(#glow-night)" opacity=".20" />
      <ellipse style={{ animationDelay: '-55s' }} cx="900" cy="140" rx="110" ry="8" fill="url(#glow-night)" opacity=".20" />
      <circle opacity="0.70" cx="910" cy="128" r="2.0" fill="#f4f1ff" />
      <circle opacity="0.61" cx="584" cy="3" r="1.5" fill="#f4f1ff" />
      <circle opacity="0.70" cx="732" cy="64" r="1.6" fill="#f4f1ff" />
      <circle opacity="0.63" cx="853" cy="95" r="1.7" fill="#f4f1ff" />
      <circle opacity="0.49" cx="612" cy="129" r="1.4" fill="#f4f1ff" />
      <circle opacity="0.56" cx="499" cy="130" r="1.1" fill="#f4f1ff" />
      <circle opacity="0.93" cx="501" cy="31" r="1.4" fill="#f4f1ff" />
      <circle opacity="0.58" cx="641" cy="130" r="1.0" fill="#f4f1ff" />
      <circle opacity="0.56" cx="659" cy="101" r="2.0" fill="#f4f1ff" />
      <circle opacity="0.76" cx="686" cy="37" r="1.9" fill="#f4f1ff" />
      <circle opacity="0.37" cx="500" cy="80" r="1.9" fill="#f4f1ff" />
      <circle opacity="0.73" cx="697" cy="105" r="2.1" fill="#f4f1ff" />
      <circle opacity="0.76" cx="485" cy="60" r="1.2" fill="#f4f1ff" />
      <circle opacity="0.42" cx="575" cy="22" r="1.6" fill="#f4f1ff" />
    </>
  );
}
