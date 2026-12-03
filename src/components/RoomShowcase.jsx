import { useState } from 'react'
import useInView from '../hooks/useInView.js'
import { pins } from '../data/content.js'
import roomPhoto from '../assets/images/e2d87d6a805721d6d70517fb215b396a.png'

// Set to false if the hotspot pins don't line up with your photo.
const SHOW_PINS = true

// Which part of the photo stays visible when the frame crops it.
// Use values like 'center', 'top', 'bottom', or '50% 30%'.
const PHOTO_FOCUS = 'center'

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
  const [openPin, setOpenPin] = useState(null)

  return (
    <section className="pt-[clamp(4rem,8vw,6.5rem)]">
      <div className="wrap">
        <div
          ref={ref}
          className="relative aspect-[2/1] min-h-[340px] overflow-hidden rounded-[34px] bg-[#d9e7ec] shadow-[0_40px_80px_-40px_rgba(11,37,51,.5)] max-sm:aspect-[4/5]"
        >
          <img
            src={roomPhoto}
            alt="A bright living room with a wall-mounted DeMurphy AC air conditioner"
            style={{ objectPosition: PHOTO_FOCUS }}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[9000ms] ease-out ${
              inView ? 'scale-100' : 'scale-[1.08]'
            }`}
          />

          {/* Darkens the bottom edge so the caption stays readable */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent to-50%" />

          {SHOW_PINS &&
            pins.map((pin, i) => (
              <Pin key={pin.title} pin={pin} open={openPin === i} onToggle={() => setOpenPin(openPin === i ? null : i)} />
            ))}

          <div className="absolute bottom-[clamp(1.2rem,3vw,2.2rem)] left-[clamp(1.2rem,3vw,2.4rem)] z-10 max-w-[28rem] text-white max-sm:right-5 max-sm:max-w-none">
            <h3 className="mb-1.5 text-[clamp(1.6rem,3.4vw,2.6rem)]">Cool in the room, quiet in the background.</h3>
            <p className="text-[1.02rem] text-white/85">
              This is what a finished DeMurphy AC install looks like: one clean unit, no visible mess.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}