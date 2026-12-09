import React from "react";
import Aboutus from "../components/Aboutus";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
// import Projects from "../components/Projects";
import Contactus from "../components/Contactus";
import Qualification from "../components/Qualification";
import Imagegalary from "../components/Imagegalary";
import Hero from "../components/Hero";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-cyan-50 text-slate-800">
  <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16 pt-28 sm:gap-12 sm:px-6 lg:px-8">
    <section id="about">
      <Hero />
    </section>
    <section id="home">
      <Aboutus />
    </section>
    <section id="qualification">
      <Qualification />
    </section>
    <section id="experience">
      <Experience />
    </section>
    <section id="skills">
      <Skills />
    </section>
    {/* <section id="projects">
      <Projects />
    </section> */}
    <section id="imagegallery">
      <Imagegalary />
    </section>
    <section id="contact">
      <Contactus />
    </section>
  </main>
</div>
  );
};

export default Home;