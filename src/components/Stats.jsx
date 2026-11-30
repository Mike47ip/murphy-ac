import useInView from '../hooks/useInView.js'
import useCountUp from '../hooks/useCountUp.js'
import { stats } from '../data/content.js'

function Stat({ value, suffix, label, start }) {
  const n = useCountUp(value, start)
  return (
    <div>
      <b className="block font-display text-[clamp(2.8rem,6vw,4.6rem)] font-extrabold leading-none tracking-[-0.04em]">
        {n.toLocaleString()}
        <i className="not-italic text-cyan">{suffix}</i>
      </b>
      <span className="mt-2.5 block max-w-[14rem] text-panel-muted">{label}</span>
    </div>
  )
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.5 })
  return (
    <section ref={ref} className="bg-panel py-20 text-on-panel">
      <div className="wrap grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-8">
        {stats.map((s) => (
          <Stat key={s.label} {...s} start={inView} />
        ))}
      </div>
    </section>
  )
}
