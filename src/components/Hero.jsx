import { Bot, GraduationCap } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import sanjeev from "../assets/sanjeevimage.png";

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-white via-sky-50 to-blue-100 p-6 shadow-[0_18px_50px_rgba(14,116,144,0.18)] sm:p-10 lg:p-12">
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-cyan-300/35 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-blue-300/30 blur-3xl" />
      
      <div className="grid items-center gap-8 lg:grid-cols-2">
        {/* Left */}
        <div className="relative z-10">
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.22em] text-sky-700">
            <Bot className="h-4 w-4 animate-bounce text-cyan-500" />
            Robotics Engineer | Tech Instructor
          </div>

          <h1 className="mt-3 text-3xl font-semibold leading-tight text-sky-900 sm:text-4xl lg:text-5xl">
            About Me
          </h1>

          <div className="mt-3 w-20 h-1 bg-gradient-to-r from-[#0057d8] to-[#0086ff] rounded-full"></div>

          <p className="mt-5 max-w-2xl leading-7 text-slate-600">
            <span className="text-[#0057d8] font-medium">Robotics Engineer</span> with 4+ years of experience in robotics, embedded systems, and automation. I work with microcontrollers, sensors, electronics, and embedded programming to develop innovative robotics projects.
          </p>

          <p className="mt-3 flex items-center gap-2 text-slate-600">
            <GraduationCap className="h-5 w-5 animate-pulse text-violet-500" />
            <span>Currently working as <span className="text-[#0057d8] font-medium">Robotics Tech Instructor</span></span>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a href="https://www.linkedin.com/in/sanjeev28kumar/" target="_blank" className="w-11 h-11 rounded-xl bg-white border border-blue-100 shadow-sm flex items-center justify-center text-[#0057d8] hover:bg-[#0057d8] hover:text-white transition" rel="noreferrer">
              <FaLinkedinIn size={20} />
            </a>
            <a href="https://github.com/softlabxsanjeev1" target="_blank" className="w-11 h-11 rounded-xl bg-white border border-blue-100 shadow-sm flex items-center justify-center text-[#0057d8] hover:bg-[#0057d8] hover:text-white transition" rel="noreferrer">
              <FaGithub size={20} />
            </a>
            <a href="https://www.instagram.com/tech_hub_2805/" target="_blank" className="w-11 h-11 rounded-xl bg-white border border-blue-100 shadow-sm flex items-center justify-center text-[#0057d8] hover:bg-gradient-to-r hover:from-pink-500 hover:to-yellow-500 hover:text-white transition" rel="noreferrer">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="relative z-10 mx-auto w-full max-w-xs sm:max-w-sm lg:ml-auto">
          <div className="relative rounded-2xl border border-sky-200/80 bg-white/70 p-4 backdrop-blur">
            <div className="absolute -top-4 -left-4 w-full h-full border border-[#0086ff]/30 rounded-"></div>
            <img src={sanjeev} alt="Sanjeev Kumar - Robotics Engineer" className="relative z-10 w-full rounded-xl object-cover shadow-[0_15px_45px_rgba(0,134,255,0.18)]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero