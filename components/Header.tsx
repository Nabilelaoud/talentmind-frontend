import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 py-4 border-b">
      <h1 className="text-xl font-bold">TalentMind</h1>

      <nav className="space-x-6">
        <Link href="/" className="hover:underline">
          Accueil
        </Link>
        <Link href="/solutions" className="hover:underline">
          Solutions
        </Link>
        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </nav>
    </header>
  );
}
