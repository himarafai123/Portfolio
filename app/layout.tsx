import "./style.css";
export const metadata = {
  title: "Hima Rafai | Software Engineer",
  description:
    "Full-stack projects and engineering notes from Hima Rafai in Kandy, Sri Lanka.",
  icons: { icon: "/assets/desk.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <header>
          <a className="brand" href="/">
            <span className="flower" />
            Hima Rafai
          </a>
          <nav>
            <a href="/#work">Projects</a>
            <a href="/#about">About</a>
            <a className="outline" href="https://github.com/himarafai123">
              GitHub
            </a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <span>© Hima Rafai</span>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
