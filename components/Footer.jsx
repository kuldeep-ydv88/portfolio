import Social from "./Social";
import { links } from "./portfolio";
export default function Footer() {
  return (
    <footer className="wrap">
      <div className="footlinks">
        {Object.entries(links).map(([id, text]) => (
          <a key={id} href={"#" + id}>
            {text}
          </a>
        ))}
        <a href="#contact">Contact</a>
      </div>
      <div className="rail">
        <span>© {new Date().getFullYear()} Kuldeep Yadav</span>
        <Social />
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
