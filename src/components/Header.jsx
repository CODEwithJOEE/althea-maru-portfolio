import { useState } from 'react'
import { FiHome, FiUser, FiMail, FiMenu, FiX } from 'react-icons/fi'

const Header = ({ activeSection, onChangeSection }) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavClick = (section) => {
    onChangeSection(section)
    setIsOpen(false) // close mobile menu after click
  }

  const baseBtn = 'flex items-center gap-2 px-4 py-1.5 rounded-full transition'

  const getBtnClasses = (section) =>
    section === activeSection
      ? `${baseBtn} bg-slate-800/70 text-white border border-slate-700`
      : `${baseBtn} text-slate-300 hover:text-white hover:bg-slate-800/50`

  return (
    <header className="w-full bg-slate-900/40 backdrop-blur-lg border-b border-slate-800 sticky top-0 z-40">
      {/* Top bar */}
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/30" />
          <h1 className="font-semibold tracking-wide">THEA</h1>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-4 text-sm">
          <button
            onClick={() => handleNavClick('home')}
            className={getBtnClasses('home')}
          >
            <FiHome />
            Home
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className={getBtnClasses('about')}
          >
            <FiUser />
            About
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={getBtnClasses('contact')}
          >
            <FiMail />
            Contact
          </button>
        </nav>

        {/* MOBILE HAMBURGER */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-full border border-slate-700 text-slate-200 hover:bg-slate-800/60"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-lg">
          <nav className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-2 text-sm">
            <button
              onClick={() => handleNavClick('home')}
              className={`${getBtnClasses('home')} w-full justify-start`}
            >
              <FiHome />
              Home
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`${getBtnClasses('about')} w-full justify-start`}
            >
              <FiUser />
              About
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`${getBtnClasses('contact')} w-full justify-start`}
            >
              <FiMail />
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
