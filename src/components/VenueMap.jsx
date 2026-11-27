export default function VenueMap({ label }) {
  return (
    <figure className="venuemap" aria-hidden="true">
      <svg viewBox="0 0 320 200" role="presentation">
        <rect width="320" height="200" fill="#ece6df" />
        <g fill="#e2dbd2">
          <rect x="18" y="18" width="70" height="34" />
          <rect x="108" y="10" width="52" height="26" />
          <rect x="228" y="24" width="74" height="42" />
          <rect x="20" y="86" width="46" height="52" />
          <rect x="232" y="112" width="66" height="44" />
          <rect x="120" y="160" width="84" height="30" />
        </g>
        <g stroke="#1a1a1a" strokeOpacity="0.14" fill="none">
          <path d="M-10 66 L330 78" strokeWidth="7" />
          <path d="M-10 150 L330 138" strokeWidth="4" />
          <path d="M96 -10 L88 210" strokeWidth="5" />
          <path d="M206 -10 L214 210" strokeWidth="3" />
          <path d="M-10 112 L330 108" strokeWidth="1.5" />
        </g>
        <path
          d="M0 132 C 60 118, 104 158, 168 140 S 268 120, 330 130"
          stroke="#91725d"
          strokeOpacity="0.4"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="206" cy="108" r="4.5" fill="#91725d" />
        <circle cx="206" cy="108" r="15" fill="none" stroke="#91725d" strokeOpacity="0.55" />
      </svg>
      <figcaption className="venuemap__cap label">
        {label} · 38°22′N 8°47′W
      </figcaption>
    </figure>
  )
}
