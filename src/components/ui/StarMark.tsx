import type { SVGProps } from 'react'

export function StarMark({ className = 'h-4 w-4', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 1.8c1.1 5.8 4.4 9.1 10.2 10.2-5.8 1.1-9.1 4.4-10.2 10.2-1.1-5.8-4.4-9.1-10.2-10.2C7.6 10.9 10.9 7.6 12 1.8Z" />
    </svg>
  )
}
