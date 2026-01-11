import { useState } from "react";
import { Link } from "react-scroll";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const menuItems = ["home", "events", "packages", "recent-planning"];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-3 items-center">

        {/* Logo */}
        <div className="text-lg font-bold text-primary">
          Vaagar & Co
        </div>

        {/* Center Links */}
        <div className="hidden md:flex justify-center gap-8 text-sm font-medium">
          {menuItems.map(item => (
            <Link
              key={item}
              to={item}
              smooth
              duration={50}
              offset={-80}
              className="cursor-pointer hover:text-primary transition"
            >
              {item.replace("-", " ").toUpperCase()}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex justify-end items-center gap-4 relative">

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

          {/* Profile Icon */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-semibold"
            >
              V
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg text-sm overflow-hidden">
                <button className="block w-full text-left px-4 py-2 hover:bg-slate-100">
                  Settings
                </button>
                <button className="block w-full text-left px-4 py-2 text-red-600 hover:bg-slate-100">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-3">
          {menuItems.map(item => (
            <Link
              key={item}
              to={item}
              smooth
              duration={500}
              offset={-80}
              className="block border-b py-2"
              onClick={() => setOpen(false)}
            >
              {item.replace("-", " ").toUpperCase()}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
