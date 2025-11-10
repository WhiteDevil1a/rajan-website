import cn from 'clsx'
import { Button } from 'components/button'
import { Link } from 'components/link'
import s from './footer.module.scss'

export const Footer = () => {
  return (
    <footer className={cn('theme-light', s.footer)}>
      <div className={cn(s.top, 'layout-grid hide-on-mobile')}>
        <p className={cn(s['first-line'], 'h1')}>
          The conversation <br />
          <span className="contrast">continues</span>
        </p>
        <div className={s['shameless-plug']}>
          <p className="h4">Rajan Bhatta</p>
          <p className="p-s">
            Transforming challenges into opportunities <br /> with a human touch
          </p>
        </div>
        <p className={cn(s['last-line'], 'h1')}>
          & open to <span className="hide-on-desktop">&nbsp;</span> new <br /> collaborations
        </p>
        <Button
          className={s.cta}
          arrow
          href="https://www.linkedin.com/in/rajan-bhatta/"
        >
          Let's connect
        </Button>
      </div>
      <div className={cn(s.top, 'layout-block hide-on-desktop')}>
        <div className={s['shameless-plug']}>
          <p className="h4">Rajan Bhatta</p>
          <p className="p-s">
            Transforming challenges into opportunities <br /> with a human touch
          </p>
        </div>
        <p className={cn(s['first-line'], 'h1')}>
          The conversation <br />
          <span className="contrast">continues</span>
          <br /> & open to <br /> new collaborations
        </p>
      </div>
      <div className={s.bottom}>
        <div className={s.links}>
          <Link
            className={cn(s.link, 'p-xs')}
            href="https://www.linkedin.com/in/rajan-bhatta/"
          >
            LinkedIn
          </Link>
          <Link
            className={cn(s.link, 'p-xs')}
            href="https://www.instagram.com/rajendra_bhatta9/"
          >
            Instagram
          </Link>
          <Link
            className={cn(s.link, 'p-xs')}
            href="mailto:hi@rajanbhatta.com.np"
          >
            Email
          </Link>
          <Link className={cn(s.link, 'p-xs')} href="#">
            Kathmandu, Nepal
          </Link>
        </div>
        <p className={cn('p-xs', s.tm)}>
          <span>©</span> {new Date().getFullYear()} rajanbhatta.com.np
        </p>
        <Button
          className={cn(s.cta, 'hide-on-desktop')}
          arrow
          href="https://www.linkedin.com/in/rajan-bhatta/"
        >
          Let's connect
        </Button>
      </div>
    </footer>
  )
}