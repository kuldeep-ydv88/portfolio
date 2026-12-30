import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profiles } from "./portfolio";
export default function Social() {
  return (
    <div className="social">
      <a href={profiles.GitHub}>
        <FaGithub aria-hidden />
        GitHub
      </a>
      <a href={profiles.LinkedIn}>
        <FaLinkedin aria-hidden />
        LinkedIn
      </a>
    </div>
  );
}
