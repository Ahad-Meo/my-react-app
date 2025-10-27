import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link,  } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
   <nav className="bg-black shadow-md fixed w-full top-0 left-0 z-50">
          <div className="container mx-auto flex items-center justify-between px-6 py-4">
            {/* Left Side: Name */}
            <h1 className="font-serif text-white border-2 border-white rounded-3xl px-3 py-1">
              Abdul Ahad
            </h1>
  
            {/* Right Side: Desktop Links */}
            <ul className="hidden md:flex space-x-8 text-white font-medium">
              <Link
                to="/"
                className="relative cursor-pointer transition-all duration-300 
                after:content-[''] after:absolute after:left-0 after:bottom-0 
                after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent 
                after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
              >
                Home
              </Link>
  
              <Link
                to="/about"
                className="relative cursor-pointer transition-all duration-300 
                after:content-[''] after:absolute after:left-0 after:bottom-0 
                after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent 
                after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
              >
                About
              </Link>
  
              <Link
                to="/contact"
                className="relative cursor-pointer transition-all duration-300 
                after:content-[''] after:absolute after:left-0 after:bottom-0 
                after:w-full after:h-0 after:bg-gradient-to-t after:from-gray-600 after:to-transparent 
                after:transition-all after:duration-300 hover:after:h-full hover:text-white px-2 py-1"
              >
                Contact
              </Link>
            </ul>
  
            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              {open ? (
                <X
                  size={28}
                  onClick={() => setOpen(false)}
                  className="cursor-pointer text-white"
                />
              ) : (
                <Menu
                  size={28}
                  onClick={() => setOpen(true)}
                  className="cursor-pointer text-white"
                />
              )}
            </div>
          </div>
  
          {/* Mobile Menu */}
          {open && (
            <div className="md:hidden bg-black/90 shadow-lg">
              <ul className="flex flex-col items-center py-4 space-y-4 text-white font-medium">
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className="hover:text-gray-400 cursor-pointer"
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  onClick={() => setOpen(false)}
                  className="hover:text-gray-400 cursor-pointer"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="hover:text-gray-400 cursor-pointer"
                >
                  Contact
                </Link>
              </ul>
            </div>
          )}
        </nav>
  );
};

export default Navbar;
