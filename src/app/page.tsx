import Hero from "./(components)/Hero";
import Work from "./(components)/Work";
import AILab from "./(components)/AILab";
import Archive from "./(components)/Archive";
import Skills from "./(components)/Skills";
import Contact from "./(components)/Contact";

export default function Home() {
  return (
    <>
      <section id="home">
        <Hero />
      </section>
      <section id="work" className="relative z-10 -mt-[20vh]">
        <Work />
      </section>
      <section id="ai-lab">
        <AILab />
      </section>
      <section id="archive">
        <Archive />
      </section>
      <section id="skills">
        <Skills />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  );
}
