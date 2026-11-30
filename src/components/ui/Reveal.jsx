import useInView from '../../hooks/useInView.js'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js'

/**
 * Fades and lifts its content in once it scrolls into view.
 * Pass a function as children to receive the `visible` flag, handy for
 * kicking off SVG animations at the same moment.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  const reduced = usePrefersReducedMotion()
  const visible = inView || reduced

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={`transition duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      {...rest}
    >
      {typeof children === 'function' ? children(visible) : children}
    </Tag>
  )
}
