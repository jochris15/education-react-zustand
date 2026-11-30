import { NavLink } from "react-router";

export default function Navbar() {
  const linkBase =
    "btn-nb px-6 py-3 text-base font-black tracking-wider";

  return (
    <nav className="flex flex-wrap justify-center gap-4 mb-6">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `${linkBase} bg-indigo-500 ${isActive
            ? "text-white rotate-2 active:bg-indigo-400"
            : "text-black rotate-n2 hover:bg-indigo-400"
          }`}
      >
        Counter
      </NavLink>
      <NavLink
        to="/todos"
        className={({ isActive }) =>
          `${linkBase} bg-rose-500 ${isActive
            ? "text-white wrap active:bg-rose-400"
            : "text-black skew-neg hover:bg-rose-400"
          }`}
      >
        Todos
      </NavLink>
    </nav>
  );
}