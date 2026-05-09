function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-slate-900">Apna Guest House</h1>
        <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
          <li>
            <a href="#about" className="hover:text-slate-900">
              About
            </a>
          </li>
          <li>
            <a href="#gallery" className="hover:text-slate-900">
              Gallery
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
