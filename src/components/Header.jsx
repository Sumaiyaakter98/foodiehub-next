import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-orange-200/70 shadow-2xs">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/foods"
          className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 bg-clip-text text-transparent"
        >
          FoodieHub
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-2 sm:gap-5 text-sm font-semibold text-slate-700">
          <Link
            href="/foods"
            className="hover:text-orange-600 transition-colors px-2 py-1 rounded-lg"
          >
            Home
          </Link>
          <Link
            href="/foods"
            className="hover:text-orange-600 transition-colors px-2 py-1 rounded-lg"
          >
            Foods
          </Link>
          <Link
            href="/posts"
            className="hover:text-orange-600 transition-colors px-2 py-1 rounded-lg"
          >
            Posts
          </Link>
          <Link
            href="/todos"
            className="hover:text-orange-600 transition-colors px-2 py-1 rounded-lg"
          >
            Todos
          </Link>
        </nav>

        {/* Right Action Button */}
        <div className="flex items-center gap-2">
          <Link
            href="/foods"
            className="btn btn-sm rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white border-none shadow-2xs hover:brightness-105"
          >
            Explore Menu
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;