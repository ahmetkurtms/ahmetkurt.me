export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-line py-8 text-xs text-muted">
      <span>© {new Date().getFullYear()} Ahmet Kurt</span>
      <a
        href="https://github.com/ahmetkurtms/ahmetkurt.me"
        target="_blank"
        rel="noopener noreferrer"
        className="link"
      >
        Source
      </a>
    </footer>
  );
}
