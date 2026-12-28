import { PinIcon } from '@/components/icons'
import { TripLink } from '@/components/search/TripLink'
import { getCarById } from '@/data/cars'
import { routeMapUrl, SCENE_CAR, SCENE_IDS, SCENE_STOPS } from '@/data/scenes'
import { getDictionary } from '@/i18n'
import { localizedPath, type Locale } from '@/i18n/locales'
import { Postcard } from './Postcard'
import styles from './Postcards.module.css'
import { SceneSwitcher } from './SceneSwitcher'

// Three drives, one for each landscape. All three are in the HTML; the stylesheet shows the one
// that matches <html data-scene>, which the buttons here and in the hero change together.
export function Postcards({ locale }: { locale: Locale }) {
  const { home, car: carText } = getDictionary(locale)
  const { hero, postcards: t } = home

  return (
    <section id="trips" className={styles.postcards} aria-labelledby="trips-title">
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <p className={styles.eyebrow}>{t.eyebrow}</p>
            <h2 id="trips-title">{t.title}</h2>
          </div>
          <SceneSwitcher label={hero.chooseScene} scenes={hero.scenes} />
        </div>

        {SCENE_IDS.map((id) => {
          const drive = t.drives[id]
          const car = getCarById(SCENE_CAR[id])
          return (
            <article key={id} className={styles.drive} data-drive={id}>
              <Postcard
                id={id}
                place={hero.scenes[id].place}
                alt={hero.scenes[id].alt}
                text={{
                  country: t.country,
                  write: t.write,
                  message: t.message,
                  greeting: t.greeting,
                  save: t.save,
                  close: t.close,
                  failed: t.failed,
                }}
              />

              <div className={styles.story}>
                <h3>{drive.title}</h3>
                <ol className={styles.stops}>
                  {SCENE_STOPS[id].map((stop) => (
                    <li key={stop}>{stop}</li>
                  ))}
                </ol>
                <p className={styles.text}>{drive.text}</p>
                <a className={styles.map} href={routeMapUrl(id)} target="_blank" rel="noopener noreferrer">
                  <PinIcon />
                  {t.openMap}
                </a>

                {car && (
                  <div className={styles.car}>
                    <div>
                      <h4>
                        {car.model} <span>{carText.orSimilar}</span>
                      </h4>
                      <p>{drive.carReason}</p>
                    </div>
                    <TripLink className={styles.view} href={localizedPath(locale, `/cars/${car.id}`)}>
                      {carText.view}
                      <span className="visually-hidden">: {car.model}</span>
                    </TripLink>
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
