import "@fontsource-variable/dm-sans";
import "./globals.css";
export const metadata = {
  title: "Kuldeep Yadav | Senior Developer & Project Coordinator",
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
