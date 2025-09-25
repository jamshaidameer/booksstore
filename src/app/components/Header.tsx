import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="shadow bg-white">
      <div className="container mx-auto flex justify-between items-center p-4">
        <img src="/logo.png" alt="Logo" className="h-10" />
        <Navbar />
      </div>
    </header>
  );
}
