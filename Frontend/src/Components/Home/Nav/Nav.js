import { useState } from 'react';
import { Link } from 'react-router-dom';

const Nav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
    setIsSubMenuOpen(false);
  };

  return (
    <header className="top-0 z-[9999] relative" data-aos="zoom-in">
      <div className="max-w-5xl mx-11">
        <div className="bg-[#eef0f0] rounded-full flex justify-between items-center h-16 px-4">
          <Link to="/">
            <img
              alt="logo"
              src="/Assets/Logo/ely_logo_dark.png"
              className="h-full w-[110px] p-2 object-contain"
            />
          </Link>

          <nav className="hidden md:flex flex-1 justify-center space-x-8 p-9">
            <div className="relative group h-full flex items-center">
              <Link
                to="/"
                className="text-base font-medium hover:text-[#f77f00] transition duration-150"
              >
                Accueil
              </Link>
            </div>

            <div className="relative group h-full flex items-center">
              <button className="flex items-center text-base font-medium hover:text-[#f77f00] transition duration-150 focus:outline-none h-full">
                Nos Écrans
                <svg
                  className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>

              <div className="absolute z-50 left-0 top-full w-48 bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-300 transform scale-95 group-hover:scale-100 origin-top">
                <div className="py-1 pt-2">
                  <Link
                    to="/EcrantGeant"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700 hover:text-white"
                  >
                    Écrans Géant
                  </Link>
                  <Link
                    to="/Borne"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700 hover:text-white"
                  >
                    Borne
                  </Link>
                  <Link
                    to="/Totem"
                    className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-700 hover:text-white"
                  >
                    Totem
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative group h-full flex items-center">
              <Link
                to="/"
                className="text-base font-medium hover:text-[#f77f00] transition duration-150"
              >
                À propos
              </Link>
            </div>

            <div className="relative group h-full flex items-center">
              <Link
                to="/ContactForm"
                className="text-base font-medium hover:text-[#f77f00] transition duration-150"
              >
                Contact
              </Link>
            </div>
          </nav>

          <div className="hidden md:block">
            <Link
              to="/login"
              className="bg-[#f77f00] text-white font-semibold px-5 py-2 rounded-full shadow-md hover:bg-[#d96c00] transition"
            >
              Login
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#0F2A48] p-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white rounded-md"
              aria-label="Menu Mobile"
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-gray-900 shadow-xl transition-all duration-300 ease-in-out z-40 ${isMobileMenuOpen
            ? 'max-h-screen opacity-100 border-t border-gray-700'
            : 'max-h-0 opacity-0 overflow-hidden'
          }`}
      >
        <div className="flex flex-col py-2">
          <Link
            to="/"
            onClick={handleMobileLinkClick}
            className="block px-4 text-white py-3 text-lg font-medium hover:bg-gray-800"
          >
            Accueil
          </Link>

          <div className="w-full">
            <button
              onClick={() => setIsSubMenuOpen(!isSubMenuOpen)}
              className="flex justify-between items-center w-full px-4 py-3 text-lg text-white font-medium hover:bg-gray-800 focus:outline-none"
            >
              Nos Écrans
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${isSubMenuOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </button>

            <div
              className={`transition-all duration-300 ease-in-out ${isSubMenuOpen
                  ? 'max-h-40 opacity-100'
                  : 'max-h-0 opacity-0 overflow-hidden'
                }`}
            >
              <ul className="flex flex-col bg-gray-800">
                <li>
                  <Link
                    to="/EcrantGeant"
                    onClick={handleMobileLinkClick}
                    className="block px-8 py-2 text-sm text-white hover:bg-gray-700"
                  >
                    EcrantGeant
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Borne"
                    onClick={handleMobileLinkClick}
                    className="block px-8 py-2 text-sm text-white hover:bg-gray-700"
                  >
                   Borne
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Totem"
                    onClick={handleMobileLinkClick}
                    className="block px-8 py-2 text-sm text-white hover:bg-gray-700"
                  >
                    Totem
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <Link
            to="/"
            onClick={handleMobileLinkClick}
            className="block px-4 text-white py-3 text-lg font-medium hover:bg-gray-800"
          >
            À propos
          </Link>
          <Link
            to="/ContactForm"
            onClick={handleMobileLinkClick}
            className="block px-4 text-white py-3 text-lg font-medium hover:bg-gray-800"
          >
            Contact          </Link>

          <Link
            to="/login"
            onClick={handleMobileLinkClick}
            className="block text-center mx-4 my-3 bg-[#f77f00] text-white font-semibold py-2 rounded-full hover:bg-[#d96c00] transition"
          >
            Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Nav;