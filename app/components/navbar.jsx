
import Link from "next/link";

function Navbar() {
  return (
    <nav className="bg-transparent">
      <div className="flex items-center justify-between py-5">
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className="text-[#16f2b3] text-3xl font-bold"
          >
            Uma Maheshwari
          </Link>
        </div>

        <ul
          className="mt-4 flex h-screen max-h-0 w-full flex-col items-start text-sm opacity-0 md:mt-0 md:h-auto md:max-h-screen md:w-auto md:flex-row md:space-x-1 md:border-0 md:opacity-100"
          id="navbar-default"
        >
          <li>
            <Link href="/#about"><div className="block px-3 py-2">ABOUT</div></Link>
          </li>
          <li>
            <Link href="/#experience"><div className="block px-3 py-2">EXPERIENCE</div></Link>
          </li>
          <li>
            <Link href="/#skills"><div className="block px-3 py-2">SKILLS</div></Link>
          </li>
          <li>
            <Link href="/#education"><div className="block px-3 py-2">EDUCATION</div></Link>
          </li>
          <li>
            <Link href="/#projects"><div className="block px-3 py-2">PROJECTS</div></Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
