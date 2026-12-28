import { TripLink } from '@/components/search/TripLink'

// Without a path the link stays on the current page.
export type NavItem = { readonly path?: string; readonly hash: string; readonly label: string }

// One link of the header or the phone menu.
export function NavLink({ item, onClick }: { item: NavItem; onClick?: () => void }) {
  if (!item.path) {
    return (
      <a href={item.hash} onClick={onClick}>
        {item.label}
      </a>
    )
  }
  return (
    <TripLink href={item.path} hash={item.hash} onClick={onClick}>
      {item.label}
    </TripLink>
  )
}
