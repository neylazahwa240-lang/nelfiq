"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "About" },
    { href: "/love", label: "Love" },
    { href: "/memories", label: "Memories" },
  ];

  return (
    <nav className="flex justify-center gap-8 p-4 bg-gradient-to-r from-blue-200 via-blue-100 to-blue-200 shadow-md">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`px-3 py-1 rounded-lg transition-colors duration-300 ${
            pathname === link.href
              ? "bg-white font-semibold text-blue-700 shadow-md"
              : "text-gray-700 hover:text-blue-600"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
