import { Arcade } from '@/components/home/Arcade'
import { Cornerstone } from '@/components/home/Cornerstone'
import { Doorways } from '@/components/home/Doorways'
import { Facade } from '@/components/home/Facade'
import { Neighborhood } from '@/components/home/Neighborhood'

/* The home page is one building: the facade with its doorway search, an arcade of three
   windows that prove what is true inside, the neighborhood out the window, four doorways in,
   and a cornerstone to close. */
export default function Home() {
  return (
    <>
      <Facade />
      <Arcade />
      <div className="tile-band" aria-hidden />
      <Neighborhood />
      <Doorways />
      <Cornerstone />
    </>
  )
}
