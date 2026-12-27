// Icons drawn to the Scenic rules: 24 x 24 viewBox, 1.7 stroke, round caps and joins.
// They are decorative (aria-hidden): the link or button next to them carries the text.

type IconProps = { className?: string }

function Icon({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  )
}

// A speech bubble. Generic on purpose: the WhatsApp logo is a trademark.
export function ChatIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 19.5 5.3 15A7.5 7.5 0 1 1 9 18.7Z" />
      <path d="M9 10.5h6M9 13.5h4" />
    </Icon>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 4h3.5l1.5 4-2 1.3a10 10 0 0 0 6.7 6.7L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
    </Icon>
  )
}

export function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Icon>
  )
}

// A headset, for the floating contact button.
export function HeadsetIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 14v-3a8 8 0 1 1 16 0v3" />
      <path d="M18 19c0 1.657-2.686 3-6 3" />
      <path d="M4 14a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
      <path d="M15 14a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2Z" />
    </Icon>
  )
}

// The three landscapes in the hero.
export function CoastIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 14C3 6 11 2 19 7c-3 0-4 1-5 3-2-1-5 0-5 2-2-.5-4 0-6 2Z" />
      <path d="M14 10l1 8M3 19q2 2 4.5 0t4.5 0 4.5 0 4.5 0" />
    </Icon>
  )
}

export function LakeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 14h18l-4 5H7Z" />
      <path d="M12 3v11M12 4l-7 8h7M15 7l4 5h-4Z" />
    </Icon>
  )
}

export function PeaksIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 20 10 5l4.2 8L17 9l5 11Z" />
      <path d="m7 11 2 1 2-2 2 1" />
    </Icon>
  )
}

// Search fields and the trust points.
export function PinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Icon>
  )
}

export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </Icon>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </Icon>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3 5 5.5v6c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5v-6Z" />
      <path d="m9 11.8 2.2 2.2 4-4.2" />
    </Icon>
  )
}
