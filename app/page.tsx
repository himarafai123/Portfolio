import { Desk, Work, Clock } from "./interactive";
export default function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <div className="role">
            <i />
            Software Engineer
          </div>
          <h1>
            Hima Rafai<span>.</span>
          </h1>
          <p>
            I build web apps in Kandy, Sri Lanka. I like working on both sides
            of the screen, from database design to the little details you can
            click.
          </p>
          <a className="action" href="#work">
            Explore my work
          </a>
        </div>
        <Desk />
      </section>
      <Work />
      <section id="about">
        <div>
          <h2>About me</h2>
          <Clock />
        </div>
        <div>
          <h3>Associate Software Engineer</h3>
          <small>CodeSofy Technologies · September 2026 to present</small>
          <p>
            I build Django websites with MySQL and Wagtail CMS so teams can
            publish their own updates. My work also covers REST APIs, interface
            design in Figma and frontend implementation with HTML, CSS and
            JavaScript.
          </p>
          <p>
            I document software requirements before implementation and work
            across the database, templates and browser to bring those features
            together.
          </p>
          <h3>Education</h3>
          <p>
            I'm completing my BSc (Hons) in Computer Science on the Software
            Engineering pathway at Kingston University, after earning an HND in
            Software Engineering at ESOFT Metro Campus.
          </p>
          <a href="https://github.com/himarafai123">Find me on GitHub</a>
        </div>
      </section>
    </>
  );
}
