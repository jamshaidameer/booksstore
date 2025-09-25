import Link from "next/link";

export function Navbar() {
  return (
    <nav className="space-x-6">
      <Link href="/" className="hover:text-blue-600">Home</Link>
      <Link href="/books" className="hover:text-blue-600">Books</Link>
      <Link href="/cart" className="hover:text-blue-600">Cart</Link>
      <Link href="/about" className="hover:text-blue-600">About</Link>
      <Link href="/contact" className="hover:text-blue-600">Contact</Link>
    </nav>
  );
}
