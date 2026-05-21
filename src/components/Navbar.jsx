export default function Navbar() {
  return (
    <nav className="p-6 flex justify-between">
      <h1>Umesh Singh Patel</h1>

      <div className="flex gap-6">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}