import styles from './page.module.css'

// Skeleton page for Phase 1. It shows the tokens and fonts; step 1.4 and Phase 3 replace it.
export default function HomePage() {
  return (
    <main className={`wrap ${styles.page}`}>
      <h1>Take the scenic route.</h1>
      <p className={styles.lede}>
        Family-run car rental in Montenegro. Pick-up at Podgorica and Tivat airports.
      </p>
      <div className={styles.actions}>
        <a className={styles.cta} href="#">
          Send request
        </a>
        <a className={styles.whatsapp} href="#">
          WhatsApp
        </a>
      </div>
      <p className={styles.signature}>The NORBIL family</p>
      <p>Zażółć gęślą jaźń · Ta den vakre veien, blåbær og øl · Čačak, Đurđevac, šuma, žuto</p>
      <section className={styles.night} data-theme="night">
        <h2>Durmitor at night</h2>
        <p>The night palette applies only to the hero.</p>
      </section>
    </main>
  )
}
