// The photo behind the heading on the airport pages. The home page has its own illustrated hero.
import styles from './Hero.module.css'

export function HeroPhoto({ alt }: { alt: string }) {
  return (
    <picture className={styles.photo}>
      <source media="(max-width: 640px)" srcSet="/images/hero-mobile.webp" type="image/webp" />
      <source srcSet="/images/hero-img.webp" type="image/webp" />
      <img src="/images/hero-img.jpg" alt={alt} width={2400} height={1351} fetchPriority="high" />
    </picture>
  )
}
