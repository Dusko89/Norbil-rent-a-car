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
