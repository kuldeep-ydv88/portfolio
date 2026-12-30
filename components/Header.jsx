import Image from "next/image";
import { ArrowDownRight, Download, ArrowDown } from "lucide-react";
export default function Header() {
  return (
    <header id="top">
      <div className="wrap hero">
        <div>
          <p className="label intro">
            <i /> Senior Developer &amp; Project Coordinator
          </p>
          <h1>
            <span>
              <b>Kuldeep</b>
            </span>
            <span>
              <b>
                Yadav<em>.</em>
              </b>
            </span>
          </h1>
          <p className="summary intro">
            I build full-stack applications with Java and Angular, and lead
            teams from the first client meeting to deployment on AWS.
          </p>
          <div className="actions intro">
            <a className="pill primary" href="#work">
              View projects <ArrowDownRight />
            </a>
            <a
              className="pill"
              href="/portfolio/resume/Kuldeep-Yadav-Resume.pdf"
              download
            >
              Résumé <Download />
            </a>
          </div>
        </div>
        <div className="portrait">
          <div className="photo">
            <Image
              src="/portfolio/assets/user-image.jpg"
              fill
              priority
              alt="Kuldeep Yadav"
            />
          </div>
          <svg className="star" viewBox="0 0 100 100" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${30 * i} 50 50)`}
                d="M50 0V100"
                stroke="currentColor"
                strokeWidth="10"
              />
            ))}
          </svg>
        </div>
      </div>
      <div className="wrap rail">
        <a href="#about" className="label">
          <ArrowDown /> Scroll to explore
        </a>
        <span>
          Java <i /> Spring Boot <i /> Angular <i /> AWS
        </span>
      </div>
    </header>
  );
}
