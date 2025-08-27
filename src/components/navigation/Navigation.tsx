import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="mx-auto bg-black flex justify-between items-center gap-4 px-5 text-sm text-white font-['Poppins']">
      <section className="logo flex-none">
        <Link to="/">
          <h1 className="text-lg font-medium">Pokémon database</h1>
        </Link>
      </section>
      <section className="hidden md:flex flex-1 flex flex-row gap-5">
        <Link
          className="py-5 transition-colors hover:text-yellow-400 transition-colors hover:text-yellow-400"
          to="/"
        >
          Search
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400 transition-colors hover:text-yellow-400"
          to="/results"
        >
          Results
        </Link>
      </section>
      <section className="hidden md:flex flex-none flex flex-row gap-5">
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/about"
        >
          About
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/contact"
        >
          Contact
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/imprint"
        >
          Imprint
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/login"
        >
          Login
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/register"
        >
          Register
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/settings"
        >
          Settings
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/terms"
        >
          Terms
        </Link>
        <Link
          className="py-5 transition-colors hover:text-yellow-400"
          to="/privacy"
        >
          Privacy
        </Link>
      </section>
      <button
        className="md:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
      {isOpen && (
        <div className="absolute top-7 left-0 w-full bg-black flex flex-col space-y-2 px-5 pb-4 md:hidden">
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400 "
            to="/"
          >
            Search
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/results"
          >
            Results
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/about"
          >
            About
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/contact"
          >
            Contact
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/imprint"
          >
            Imprint
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/login"
          >
            Login
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/register"
          >
            Register
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/settings"
          >
            Settings
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/terms"
          >
            Terms
          </Link>
          <Link
            className="py-2 border-b border-gray-700 transition-colors hover:text-yellow-400"
            to="/privacy"
          >
            Privacy
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navigation;
