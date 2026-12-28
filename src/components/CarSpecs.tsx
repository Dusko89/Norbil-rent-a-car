import { BagIcon, CheckIcon, FuelIcon, GearIcon, PersonIcon } from '@/components/icons'
import type { Car } from '@/data/cars'
import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import styles from './CarSpecs.module.css'

// The facts about a car with their icons, the same on the cards and on the car page.
// The car page also names the fuel.
export function CarSpecs({ locale, car, showFuel }: { locale: Locale; car: Car; showFuel?: boolean }) {
  const t = getDictionary(locale)

  return (
    <ul className={styles.specs}>
      {/* The gearbox stands out: guests have mistaken a manual for an automatic before. */}
      <li className={styles.gearbox}>
        <GearIcon />
        {t.transmissions[car.transmission]}
      </li>
      <li>
        <PersonIcon />
        {t.car.seatsCount(car.seats)}
      </li>
      <li>
        <BagIcon />
        {t.car.bagsCount(car.bags)}
      </li>
      {showFuel && (
        <li>
          <FuelIcon />
          {t.fuels[car.fuel]}
        </li>
      )}
      <li>
        <CheckIcon />
        {t.car.noDeposit}
      </li>
    </ul>
  )
}
