import { useState } from 'react'
import useInView from '../hooks/useInView.js'
import { pins } from '../data/content.js'

/** Illustrated living room, shown until /public/murphy-room.jpg exists. */
function RoomIllustration() {
  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustration of a living room with a wall-mounted air conditioner above a sofa"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E4EFF3" />
          <stop offset="1" stopColor="#CFE1E8" />
        </linearGradient>
        <linearGradient id="room-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="600" fill="url(#room-wall)" />
      <rect y="470" width="1200" height="130" fill="#B98F66" />
      <rect y="470" width="1200" height="8" fill="#9C774F" />
      <g opacity=".25" stroke="#7a5a3a" strokeWidth="2"><path d="M0 505h1200M0 540h1200M0 575h1200" /></g>
      <rect x="80" y="90" width="260" height="290" rx="6" fill="#BFE6F2" stroke="#fff" strokeWidth="14" />
      <path d="M210 90v290M80 235h260" stroke="#fff" strokeWidth="8" />
      <path d="M95 105l90 0-90 130z" fill="#fff" opacity=".35" />
      <path d="M340 380L620 600H180z" fill="url(#room-beam)" opacity=".55" />

      <rect x="470" y="70" width="380" height="104" rx="26" fill="#FBFDFE" stroke="#C7DBE3" strokeWidth="2" />
      <rect x="496" y="100" width="170" height="8" rx="4" fill="#D8E8EE" />
      <rect x="770" y="96" width="50" height="24" rx="7" fill="#0B2533" />
      <text x="795" y="113" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fontWeight="600" fill="#7FDDEE">22°</text>
      <rect x="494" y="146" width="332" height="12" rx="6" fill="#B7D2DC" />
      <rect x="498" y="152" width="324" height="14" rx="5" fill="#8FB2C0" />
      <g fill="none" stroke="#7FDDEE" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 16" opacity=".9">
        <path className="airline" d="M540 176c-24 50 24 80-4 150" />
        <path className="airline" d="M620 176c-18 56 24 90 0 160" />
        <path className="airline" d="M700 176c-24 50 22 86-2 164" />
        <path className="airline" d="M780 176c-18 54 22 82 0 152" />
      </g>

      <rect x="430" y="330" width="460" height="130" rx="30" fill="#3E6B7C" />
      <rect x="410" y="370" width="60" height="100" rx="22" fill="#315A6A" />
      <rect x="850" y="370" width="60" height="100" rx="22" fill="#315A6A" />
      <rect x="455" y="360" width="200" height="82" rx="18" fill="#4B7C8F" />
      <rect x="665" y="360" width="200" height="82" rx="18" fill="#4B7C8F" />
      <rect x="470" y="470" width="14" height="22" rx="4" fill="#2a2a2a" />
      <rect x="836" y="470" width="14" height="22" rx="4" fill="#2a2a2a" />

      <rect x="960" y="410" width="110" height="14" rx="5" fill="#8a6a46" />
      <rect x="975" y="424" width="10" height="68" fill="#8a6a46" />
      <rect x="1045" y="424" width="10" height="68" fill="#8a6a46" />
      <rect x="1012" y="340" width="6" height="70" fill="#444" />
      <path d="M985 345l30-60 30 60z" fill="#F7E3B4" />

      <path d="M1110 470l-12-70h50l-12 70z" fill="#C9724F" />
      <g fill="#4F8F63">
        <ellipse cx="1124" cy="360" rx="14" ry="42" transform="rotate(-18 1124 360)" />
        <ellipse cx="1148" cy="368" rx="14" ry="38" transform="rotate(20 1148 368)" />
        <ellipse cx="1128" cy="340" rx="12" ry="36" />
      </g>
      <ellipse cx="650" cy="545" rx="330" ry="30" fill="#E8F3F7" opacity=".7" />
    </svg>
  )
}

function Pin({ pin, open, onToggle }) {
  return (
    <div className="group absolute z-20" style={{ left: pin.x, top: pin.y }}>
      <button
        type="button"
        aria-label={pin.title}
        aria-expanded={open}
        onClick={onToggle}
        className="pin-ping relative h-[34px] w-[34px] rounded-full bg-white text-[1.1rem] font-bold leading-none text-navy shadow-[0_6px_18px_rgba(0,0,0,.3)]"
      >
        +
      </button>
      <div
        role="tooltip"
        className={`pointer-events-none absolute left-1/2 top-[calc(100%+12px)] w-[min(240px,60vw)] -translate-x-1/2 rounded-2xl bg-white p-4 text-[.95rem] leading-snug text-navy shadow-[0_20px_40px_-12px_rgba(0,0,0,.4)] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 ${
          open ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
        }`}
      >
        <b className="mb-0.5 block font-display text-[1.05rem]">{pin.title}</b>
        {pin.text}
      </div>
    </div>
  )
}

export default function RoomShowcase() {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const [hasPhoto, setHasPhoto] = useState(false)
  const [openPin, setOpenPin] = useState(null)

  return (
    <section className="pt-[clamp(4rem,8vw,6.5rem)]">
      <div className="wrap">
        <div
          ref={ref}
          className="relative aspect-[2/1] min-h-[340px] overflow-hidden rounded-[34px] bg-[#d9e7ec] shadow-[0_40px_80px_-40px_rgba(11,37,51,.5)] max-sm:aspect-[4/5]"
        >
          {/* Drop a photo at public/murphy-room.jpg and it replaces the illustration automatically. */}
          <img
            src="/murphy-room.jpg"
            alt="A bright living room with a wall-mounted Murphy AC air conditioner above the sofa"
            onLoad={(e) => setHasPhoto(e.currentTarget.naturalWidth > 0)}
            onError={() => setHasPhoto(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[9000ms] ease-out ${
              hasPhoto ? '' : 'hidden'
            } ${inView ? 'scale-100' : 'scale-[1.08]'}`}
          />
          {!hasPhoto && <RoomIllustration />}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 to-transparent to-45%" />

          {pins.map((pin, i) => (
            <Pin key={pin.title} pin={pin} open={openPin === i} onToggle={() => setOpenPin(openPin === i ? null : i)} />
          ))}

          <div className="absolute bottom-[clamp(1.2rem,3vw,2.2rem)] left-[clamp(1.2rem,3vw,2.4rem)] z-10 max-w-[28rem] text-white max-sm:right-5 max-sm:max-w-none">
            <h3 className="mb-1.5 text-[clamp(1.6rem,3.4vw,2.6rem)]">Cool in the room, quiet in the background.</h3>
            <p className="text-[1.02rem] text-white/85">
              This is what a finished Murphy AC install looks like: one clean unit, no visible mess.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
