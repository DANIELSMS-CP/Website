/** The four-point star from Aemeath's eyes and gloves. */
export default function Star({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className={className} fill="currentColor">
      <path d="M16 0c1.500 10 6 14.500 16 16-10 1.500-14.500 6-16 16-1.500-10-6-14.500-16-16 10-1.500 14.500-6 16-16z" />
    </svg>
  )
}
