import "@fontsource-variable/dm-sans";
import "./globals.css";
export const metadata = {
  openGraph: {
    type: "website",
    url: "https://kuldeep-ydv88.github.io/portfolio/",
    title: "Kuldeep Yadav | Senior Software Engineer",
    description:
      "Java, Angular and AWS projects in field service, real estate and commerce.",
    images: [
      "https://kuldeep-ydv88.github.io/portfolio/assets/profile-img.png",
    ],
  },
  title: "Kuldeep Yadav | Senior Software Engineer | Full Stack Developer",
  description:
    "Java and Angular developer leading multi-tenant software projects from design to production on AWS.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
