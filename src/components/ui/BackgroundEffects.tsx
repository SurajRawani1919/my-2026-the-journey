/**
 * Fixed, page-wide atmosphere: two very soft colour glows, a masked grid and
 * film grain. Pure CSS — static layers the browser composites once.
 */
export function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[25vmax] -top-[20vmax] size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgb(168_85_247/0.11),transparent)]" />
      <div className="absolute -right-[25vmax] top-[25vh] size-[65vmax] rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.07),transparent)]" />
      <div className="absolute inset-0 noise opacity-[0.05]" />
    </div>
  )
}
