interface OwlLogoProps {
  className?: string
}

/**
 * Official "owlleeve" 3D mascot logo mark extracted directly from the reference design.
 */
export function OwlLogo({ className = 'h-9 w-9' }: OwlLogoProps) {
  return (
    <img
      src="/owlleeve-logo.png?v=2"
      alt=""
      aria-hidden="true"
      className={`object-contain select-none ${className}`}
    />
  )
}
