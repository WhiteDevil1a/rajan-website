import { Button } from 'components/button'
import s from './modal.module.scss'
import cn from 'clsx'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { useStore } from 'lib/store'

const Instagram = dynamic(() => import('icons/instagramb.svg'), { ssr: false })

export function Modal() {
  const [active, setActive] = useState(false)

  const lenis = useStore(({ lenis }) => lenis)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setActive(true)
    }, 10000)

    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    if (!lenis) return

    if (active) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [active])

  return (
    <div
      className={cn(
        s.modal,
        'layout-grid-inner theme-light',
        active && s.active
      )}
      onClick={() => setActive(false)}
    >
      <div className={s.content} onClick={(e) => e.stopPropagation()}>
        <button className={s.close} onClick={() => setActive(false)}></button>
        <div className={cn(s.text, 'p')}>
          <p>
            Enjoying the experience?
            <br />
            Follow along for more creative work and updates.
          </p>
          <br />
          <p>
            Join me on Instagram to see behind the scenes
            <br />
            and new projects as they happen.
          </p>
        </div>
        <Button
          className={cn(s.cta)}
          arrow
          icon={<Instagram />}
          href="https://www.instagram.com/rajendra_bhatta9/"
        >
          follow on instagram
        </Button>
      </div>
    </div>
  )
}