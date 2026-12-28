import styles from './Sky.module.css'

// Positions and timing from the Scenic design, in percent of the illustration.
const STARS = [
  [36, 12], [41, 23], [47, 8], [50, 17], [52, 6], [55.4, 8.7], [60.6, 15],
  [65, 12], [71, 7], [76, 14], [82, 5], [84, 17], [45, 18], [38, 36],
] as const

// Stars that twinkle and lamps that glow over the Durmitor night. Decoration only.
export function NightSky() {
  return (
    <div className={styles.night} aria-hidden="true">
      {STARS.map(([x, y], index) => (
        <i key={x} className={styles.star} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${index * -0.63}s` }} />
      ))}
      <i className={`${styles.lamp} ${styles.nearHeadlight}`} />
      <i className={`${styles.lamp} ${styles.farHeadlight}`} />
      <i className={`${styles.lamp} ${styles.cabin}`} />
    </div>
  )
}

// Three birds over the two daytime scenes. Decoration only.
export function Birds() {
  return (
    <div className={styles.birds} aria-hidden="true">
      {[0, 1, 2].map((bird) => (
        <svg key={bird} viewBox="0 0 40 15" fill="currentColor">
          <path d="M0 2Q12 0 20 9Q30 0 40 1Q28 4 21 14Q20 15 19 14Q12 5 0 2" />
        </svg>
      ))}
    </div>
  )
}
