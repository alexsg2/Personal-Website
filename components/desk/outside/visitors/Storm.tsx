/** Two flashes of lightning. */
export default function Storm() {
  return (
    <>
      <rect className="opacity-0 animate-fl" x="380" y="-60" width="720" height="460" fill="#dfe8ff" />
      <g className="opacity-0 animate-bo1">
        <path d="M640 -10L618 52L636 50L604 116L626 112L598 176" fill="none" stroke="#f4f6ff" strokeWidth="3.4" strokeLinejoin="round" />
        <path d="M618 82L640 104L634 124" fill="none" stroke="#f4f6ff" strokeWidth="1.8" />
      </g>
      <g className="opacity-0 animate-bo2">
        <path d="M900 -10L914 46L896 48L922 108L904 108L918 168" fill="none" stroke="#f4f6ff" strokeWidth="3" strokeLinejoin="round" />
      </g>
    </>
  );
}
