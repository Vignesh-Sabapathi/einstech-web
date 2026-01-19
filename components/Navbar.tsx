import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-6 border-b px-10 py-4">
      <Link href="/" className="font-semibold">Einstech</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/projects">Projects</Link>
    </nav>
  );
}