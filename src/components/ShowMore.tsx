import { ChevronIcon } from './icons'
import styles from './ShowMore.module.css'

type Props = { open: boolean; controls: string; more: string; fewer: string; onToggle: () => void }

// The button under a shortened list. The rest of the list is always in the HTML, only hidden.
export function ShowMore({ open, controls, more, fewer, onToggle }: Props) {
  return (
    <button type="button" className={styles.button} aria-expanded={open} aria-controls={controls} onClick={onToggle}>
      {open ? fewer : more}
      <ChevronIcon />
    </button>
  )
}
