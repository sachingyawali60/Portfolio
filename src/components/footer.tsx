import Link from "next/link";
import { personal } from "@/data/personal";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="footer-name" href="/">{personal.name}</Link>
          <p>{personal.title}</p>
        </div>
        <div className="footer-links">
          <Link href="/experience">Experience</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <p className="copyright">© 2026 {personal.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
