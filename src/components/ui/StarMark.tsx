import type { SVGProps } from 'react'

export function StarMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c.62 6.48 5.13 10.99 12 12-6.87 1.01-11.38 5.52-12 12-.62-6.48-5.13-10.99-12-12C6.87 10.99 11.38 6.48 12 0Z" />
    </svg>
  )
}
