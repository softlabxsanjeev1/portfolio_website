import { BookOpenCheck, FlaskConical, Lightbulb } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden rounded- border border-blue-200 bg-gradient-to-br from-white via-sky-50 to-blue-100 p-8 sm:p-10 shadow-xl"
    >
      <div className="absolute -top-20 left-0 h-60 w-60 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-60 w-60 rounded-full bg-cyan-200/40 blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-200 bg-white shadow-sm">
            <BookOpenCheck className="h-5 w-5 animate-pulse text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-800">About</h2>
            <p className="mt-1 text-sm text-slate-500">Robotics & STEM Education, Innovation and practical learning.</p>
          </div>
        </div>

        <div className="mt-6 space-y-4 leading-7 text-slate-600">
          <p>I work with microcontrollers, sensors, electronics, and embedded programming to develop innovative robotics projects and practical automation solutions.</p>
          <p>Currently guiding students in robotics, programming, electronics, and STEM education through hands-on projects and practical learning experiences.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <FlaskConical className="mb-3 h-6 w-6 text-cyan-500" />
            <h3 className="text-base font-semibold text-[#0057d8]">Robotics & Embedded</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">Developing robotics projects, exploring embedded technologies and automation.</p>
          </div>

          <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <BookOpenCheck className="mb-3 h-6 w-6 text-blue-500" />
            <h3 className="text-base font-semibold text-[#0057d8]">STEM Education</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">Inspiring students through practical learning, innovation and hands-on projects.</p>
          </div>

          <div className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <Lightbulb className="mb-3 h-6 w-6 text-sky-500" />
            <h3 className="text-base font-semibold text-[#0057d8]">Student Innovation</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">Building technical confidence and problem-solving skills through real projects.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;