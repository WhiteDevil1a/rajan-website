import { useMediaQuery } from '@darkroom.engineering/hamo'
import cn from 'clsx'
import { useStore } from 'lib/store'
import { useEffect, useState } from 'react'
import s from './intro.module.scss'

export const Intro = () => {
  const isMobile = useMediaQuery('(max-width: 800px)')
  const [isLoaded, setIsLoaded] = useState(false)
  const [scroll, setScroll] = useState(false)
  const introOut = useStore(({ introOut }) => introOut)
  const setIntroOut = useStore(({ setIntroOut }) => setIntroOut)
  const lenis = useStore(({ lenis }) => lenis)

  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(true)
    }, 1000)
  }, [])

  useEffect(() => {
    if (isMobile) {
      lenis.start()
      document.documentElement.classList.toggle('intro', false)
      return
    }

    if (!scroll) {
      document.documentElement.classList.toggle('intro', true)
    }

    if (!lenis) return
    if (scroll) {
      lenis.start()
      document.documentElement.classList.toggle('intro', false)
    } else {
      setTimeout(() => {
        lenis.stop()
      }, 0)

      document.documentElement.classList.toggle('intro', true)
    }
  }, [scroll, lenis, isMobile])

  return (
    <div
      className={cn(s.wrapper, isLoaded && s.out)}
      onTransitionEnd={(e) => {
        e.target.classList.forEach((value) => {
          if (value.includes('out')) {
            setScroll(true)
          }
          if (value.includes('show')) {
            setIntroOut(true)
          }
        })
      }}
    >
      <div className={cn(isLoaded && s.relative)}>
        <LNS isLoaded={isLoaded} fill={'var(--black)'} />
        <EI
          isLoaded={isLoaded}
          fill={'var(--black)'}
          className={cn(introOut && s.translate)}
        />
      </div>
    </div>
  )
}

export const Title = ({ className }) => {
  const introOut = useStore(({ introOut }) => introOut)

  return (
    <div className={className}>
      <LNS fill={'var(--pink)'} />
      <EI
        fill={'var(--pink)'}className={cn(introOut && s.translate, s.mobile)}
      />
    </div>
  )
}

// Using your rajan.svg file from public folder
const LNS = ({ isLoaded, className, fill }) => {
  return (
    <div 
      className={cn(s.lns, className)}
      style={{ color: fill }}
    >
      <object 
        type="image/svg+xml" 
        data="/rajan.svg"
        className={cn(s.start, isLoaded && s.show)}
        style={{ width: '100%', height: '100%' }}
      >
        RajaN
      </object>
    </div>
  )
}

const EI = ({ isLoaded, className, fill }) => {
  return (
    <div 
      className={cn(s.ei, className)}
      style={{ color: fill }}
    >
      <object 
        type="image/svg+xml" 
        data="/rajan.svg"
        className={cn(s.start, isLoaded && s.show)}
        style={{ width: '100%', height: '100%' }}
      >
        RajaN
      </object>
    </div>
  )
}