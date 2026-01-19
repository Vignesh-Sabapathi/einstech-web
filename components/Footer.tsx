export default function Footer() {
  return (
    <footer className="px-10 py-10 border-t text-center text-gray-500">
      <p>
        © {new Date().getFullYear()} Einstech. Built with curiosity and discipline.
      </p>
    </footer>
  );
}