import { FaHome, FaSearch, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="h-16 border-b flex items-center justify-between px-6">
      <h1 className="text-2xl font-bold text-blue-600">
        SocialHub
      </h1>

      <div className="flex items-center gap-6">
        <FaHome size={22} className="cursor-pointer" />
        <FaSearch size={22} className="cursor-pointer" />
        <FaUserCircle size={24} className="cursor-pointer" />
      </div>
    </nav>
  );
}

export default Navbar;