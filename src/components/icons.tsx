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

// Only on links that open a WhatsApp chat.
export function WhatsAppIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M21 11.7a9 9 0 0 1-13.35 7.9L3 21l1.33-4.57A9 9 0 1 1 21 11.7Z" />
      <path
        d="M8.1 6.8q.9-.38 1.2.24l.94 2c.37.85-.28 1.15-.76 1.86q1.11 2.47 3.85 3.64c.73-.53.84-1.64 1.8-1.22l2.07.99c.71.35.06 2.83-1.96 2.88-3.92.11-8.59-4.77-8.6-7.85 0-1.35.88-2.3 1.46-2.54Z"
        fill="currentColor"
        stroke="none"
      />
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

// "Write a postcard".
export function PostcardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 6 10 8L22 6M2 19l7-7m6 0 7 7" />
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

export function TickIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Icon>
  )
}

export function PlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  )
}

export function PlaneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3 14.3 1.6 1.6a2 2 0 0 0 2.3.5l13.5-6a2 2 0 0 0-1.6-3.6l-5.1 2.1L7.3 5l-2 .8 4.2 4.9-4 1.7-3-1.3-1.4.6Z" />
      <path d="M3 20h18" />
    </Icon>
  )
}

export function UnlimitedIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 12C9.7 9.25 8.4 7.2 6.1 7.2c-5.6 0-5.6 9.6 0 9.6 4.3 0 7.2-9.6 11.8-9.6 5.6 0 5.6 9.6 0 9.6-2 0-3.1-1.6-3.9-2.5" />
    </Icon>
  )
}

export function CardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="M2 9h20M6 15h4m4 0 1.5 1.5 3-3" />
    </Icon>
  )
}

export function GlobeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4" ry="9.5" />
      <path d="M3 12h18" />
    </Icon>
  )
}

export function ChevronIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  )
}

// Google's own mark in its own colours, only next to the link to our Google reviews.
export function GoogleIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285f4" d="M23 12.3c0-.8-.07-1.55-.22-2.3H12v4.4h6.16c-.3 1.43-1.1 2.68-2.3 3.49v2.89h3.72C21.76 18.79 23 15.85 23 12.3z" />
      <path fill="#34a853" d="M12 23.5c3 0 5.57-.99 7.58-2.72l-3.72-2.89A6.9 6.9 0 0 1 5.45 14.1H1.6v2.98A11.5 11.5 0 0 0 12 23.5z" />
      <path fill="#fbbc05" d="M5.45 14.1a7.02 7.02 0 0 1 0-4.22V6.92H1.6a11.42 11.42 0 0 0 0 10.16z" />
      <path fill="#ea4335" d="M12 5.03c1.7 0 3.2.59 4.4 1.69l3.3-3.23A11.05 11.05 0 0 0 12 .5 11.5 11.5 0 0 0 1.6 6.92l3.85 2.96A6.93 6.93 0 0 1 12 5.03z" />
    </svg>
  )
}

// The facts on a car card.
export function GearIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="5" cy="5" r="2" />
      <circle cx="12" cy="5" r="2" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="12" cy="19" r="2" />
      <path d="M5 7v10m7-10v10m7-10v5H5" />
    </Icon>
  )
}

export function PersonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="7" r="4" />
      <path d="M4.5 21v-2a6.5 6.5 0 0 1 6.5-6h2a6.5 6.5 0 0 1 6.5 6v2" />
    </Icon>
  )
}

export function FuelIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 21V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16M3 21h13M8 7h3v3H8Z" />
      <path d="M14 12h1.5a1.5 1.5 0 0 1 1.5 1.5V16a1.75 1.75 0 0 0 3.5 0V8.5L17.5 5.5" />
    </Icon>
  )
}

export function BagIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="6" width="16" height="14" rx="3" />
      <path d="M9 6V3h6v3m-7 4v6m8-6v6M8 20v1m8-1v1" />
    </Icon>
  )
}
