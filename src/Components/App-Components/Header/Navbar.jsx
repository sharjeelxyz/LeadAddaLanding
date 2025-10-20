import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#0e0a3af3] text-white w-full">
      <div className="flex justify-between items-center mx-5 lg:mx-10 py-5">
        <div>
          <h1 className="text-2xl font-bold">LOGO</h1>
        </div>

        <button
          className="block [@media(max-width:1060px)]:block hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div className="flex font-semibold items-center gap-8 text-[16px] [@media(max-width:1060px)]:hidden">
          <Link to="#" className="hover:text-gray-300 transition-colors">
            Product
          </Link>
          <Link to="#" className="hover:text-gray-300 transition-colors">
            Managed Services
          </Link>

          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
            <span>Solution</span>
            <ChevronDown size={16} />
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
            <span>Resources</span>
            <ChevronDown size={16} />
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
            <span>Contact</span>
            <ChevronDown size={16} />
          </div>

          <Link to="#" className="hover:text-gray-300 transition-colors">
            Pricing
          </Link>
        </div>

        <div className="space-x-2 [@media(max-width:1060px)]:hidden">
          <button className="px-4 py-2 text-[17px] font-extralight">
            <span className="cursor-pointer">Login</span>
          </button>
          <button className="px-5 py-[6px] rounded-4xl border transition-colors font-extralight">
            Contact Sales
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="bg-[#0e0a3af3] text-white px-5 py-4 space-y-4 font-medium border-t border-gray-700 [@media(min-width:1060px)]:hidden">
          <Link
            to="#"
            className="block hover:text-gray-300 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Product
          </Link>
          <Link
            to="#"
            className="block hover:text-gray-300 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Managed Services
          </Link>
          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
            <span>Solution</span>
            <ChevronDown size={16} />
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
            <span>Resources</span>
            <ChevronDown size={16} />
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors">
            <span>Contact</span>
            <ChevronDown size={16} />
          </div>
          <Link
            to="#"
            className="block hover:text-gray-300 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Pricing
          </Link>

          <div className="flex flex-col gap-3 pt-3 border-t border-gray-700">
            <button className="px-4 py-2 text-[17px] font-extralight text-left">
              Login
            </button>
            <button className="px-5 py-[6px] rounded-4xl border transition-colors font-extralight w-fit">
              Contact Sales
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
