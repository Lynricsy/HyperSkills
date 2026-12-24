'use client'

export default function ReportsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div role="alert">
      <p>Reports could not be loaded. Reference: {error.digest}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  )
}
