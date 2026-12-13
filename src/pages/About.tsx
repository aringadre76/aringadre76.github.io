import { Link } from "react-router-dom";
import { Icon, PageTitle } from "../components/ui";

export default function About() {
  return (
    <>
      <PageTitle title="About me" />
      <div className="wrap page about">
        <section>
          <h2>Hi, I’m Arin.</h2>
          <p>
            I’m a software engineer studying Applied Data Intelligence at San José State
            University. I like building tools that help people make sense of data.
          </p>
          <p>
            At Nutanix, I built a dashboard so engineers could compare how different
            language models run on CPUs. At The Difference, I worked on the Flutter
            app and cut deployment time from 45 minutes to 12.
          </p>
          <p>
            A few of my favorite projects start with baseball. I’ve built tools
            to compare MLB players and explored how a pitcher’s throwing motion
            relates to injury risk.
          </p>
          <Link className="text-link" to="/projects">Explore my projects <Icon name="arrow" /></Link>
        </section>
        <aside>
          <h2>Education</h2>
          <h3>San José State University</h3>
          <p>M.S. in Applied Data Intelligence, in progress</p>
          <h3>UC Santa Cruz</h3>
          <p>B.A. in Network and Digital Technology</p>
          <h2>Tools I use</h2>
          <p>Python, C++, TypeScript, React, Flutter, Django, PyTorch, and Docker</p>
        </aside>
      </div>
    </>
  );
}
