import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
]

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);

  const scrollToSection = (id) => {
    setMobileMenu(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-sky-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        
        <a
          onClick={() => scrollToSection("home")}
          className="text-lg font-semibold tracking-wide text-sky-700 cursor-pointer"
        >
          Sanjeev Kumar
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6 text-sm text-slate-600">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => scrollToSection("contact")}
            className="rounded-full border border-sky-200 bg-sky-600 px-5 py-2 text-sm font-semibold text-white flex items-center gap-2 transition hover:bg-sky-700"
          >
            Contact <ArrowUpRight size={16} />
          </button>
        </nav>

        {/* Mobile Btn */}
        <button className="md:hidden text-sky-700" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden border-t border-sky-100 bg-white/95 backdrop-blur px-4 py-6">
          <ul className="flex flex-col gap-4 text- text-slate-600">
            {navItems.map((item) => (
              <li key={item.id}>
                <button onClick={() => scrollToSection(item.id)} className="w-full text-left hover:text-sky-700 transition">
                  {item.label}
                </button>
              </li>
            ))}
            <button
              onClick={() => scrollToSection("contact")}
              className="mt-2 rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white flex items-center justify-center gap-2"
            >
              Contact <ArrowUpRight size={16} />
            </button>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar