import Link from "next/link";

export default function Header() {
  return (
    <header className="p-4 border-b flex justify-between items-center bg-white">
      <h1 className="text-xl font-bold">
        Friend Billy Book
      </h1>
      <nav className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </nav>
    </header>
  );
}
