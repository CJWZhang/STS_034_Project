import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronDown } from 'lucide-react'
import { modules } from '#/data/modules'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const linkBase =
    'text-sm font-medium text-fg-muted hover:text-fg transition-colors'

  return (
    <header className="sticky top-0 z-50 bg-bg/70 backdrop-blur-xl border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-fg group">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-fg opacity-60 animate-ping" />
            <span className="relative inline-flex rounded-full size-2 bg-fg" />
          </span>
          <span className="font-display text-[15px] tracking-tight">
            AI Safety
          </span>
          <span className="font-mono text-[11px] text-fg-subtle">
            /MickeyMod
          </span>
        </Link>

        <ul className="flex items-center gap-1">
          <li>
            <Link
              to="/"
              activeOptions={{ exact: true }}
              className={`${linkBase} px-3 py-1.5 rounded-md hover:bg-surface-2`}
              activeProps={{
                className:
                  'text-sm font-medium px-3 py-1.5 rounded-md text-fg bg-surface-2',
              }}
            >
              Home
            </Link>
          </li>

          <li ref={wrapperRef} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={`${linkBase} flex items-center gap-1 px-3 py-1.5 rounded-md hover:bg-surface-2`}
            >
              Modules
              <ChevronDown
                className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
              />
            </button>

            {open && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-[22rem] bg-surface-1 rounded-lg shadow-2xl border border-border overflow-hidden fade-up z-10"
              >
                <Link
                  to="/modules"
                  onClick={() => setOpen(false)}
                  className="block px-5 py-3.5 hover:bg-surface-2 border-b border-border group transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-fg">
                      All modules
                    </span>
                    <span className="font-mono text-[10px] text-fg-subtle group-hover:text-accent transition-colors">
                      /modules
                    </span>
                  </div>
                  <span className="block text-xs text-fg-muted mt-0.5">
                    Course overview
                  </span>
                </Link>
                {modules.map((m) => (
                  <Link
                    key={m.slug}
                    to="/modules/$moduleId"
                    params={{ moduleId: m.slug }}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-3.5 hover:bg-surface-2 border-b border-border last:border-b-0 group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-fg-subtle group-hover:text-accent transition-colors">
                        {String(m.number).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-medium text-fg flex-1">
                        {m.title}
                      </span>
                    </div>
                    <span className="block ml-7 text-xs text-fg-muted mt-0.5">
                      {m.tagline}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </li>

          <li>
            <Link
              to="/extras"
              className={`${linkBase} px-3 py-1.5 rounded-md hover:bg-surface-2`}
              activeProps={{
                className:
                  'text-sm font-medium px-3 py-1.5 rounded-md text-fg bg-surface-2',
              }}
            >
              Extras
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
