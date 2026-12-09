import { useState } from "react";
import { Image as ImageIcon, PlayCircle } from "lucide-react";

// Tere Images
import presentation1 from "../assets/gallary/exhibitionimages/img2.jpeg";
import presentation2 from "../assets/gallary/exhibitionimages/img3.jpeg";
import presentation3 from "../assets/gallary/exhibitionimages/img1.jpeg";
import presentation4 from "../assets/gallary/exhibitionimages/img4.jpeg";
import presentation5 from "../assets/gallary/img1.jpeg";
import presentation6 from "../assets/gallary/img2.jpeg";
import presentation7 from "../assets/gallary/img3.jpeg";
import presentation8 from "../assets/gallary/img4.jpeg";
import presentation9 from "../assets/gallary/img5.jpeg";
import presentation10 from "../assets/gallary/img6.jpeg";

const galleryItems = [
 {
  src: presentation1,
  quote: "I was happy to share and present as a part of the Science Exhibition at Vidya Devi Jindal School.",
},
{
  src: presentation2,
  quote: "Being a part of the Science Exhibition at Vidya Devi Jindal School was a great experience of sharing ideas and innovative solutions.",
},
  {
  src: presentation3,
  quote: "Introducing my product to farmers, discussing its features and how it can bring innovation to agriculture.",
},
{
  src: presentation4,
  quote: "These are all my 3D printed models, presented as part of the Science Exhibition at Vidya Devi Jindal School.",
},
  {
    src: presentation5,
    quote: "Working on full stack applications, business software and scalable web solutions.",
  },
  {
    src: presentation6,
    quote: "Presentations focus on problem-solving approaches and software architecture.",
  },
  {
    src: presentation7,
    quote: "Sharing development strategies and modern software solutions with teams.",
  },
  {
    src: presentation8,
    quote: "Collaborating with teams and clients to deliver high-quality digital experiences.",
  },
  {
    src: presentation9,
    quote: "Building scalable solutions that help businesses improve efficiency and growth.",
  },
  {
    src: presentation10,
    quote: "Technical presentations on modern web technologies and team collaboration.",
  },
];

function Imagegalary() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem = galleryItems[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  return (
    <section
      id="imagegallery"
      className="relative overflow-hidden rounded- border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 sm:p-8 shadow-xl"
    >
      {/* Background Glow */}
      <div className="absolute -top-20 -left-16 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-sky-200/40 blur-3xl" />

      {/* HEADING */}
      <div className="relative z-10 mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100">
          <ImageIcon className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            Presentation & Work Showcase
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Explore presentation, projects and work showcase.
          </p>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="w-full">
          <div className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg">
            <img
              src={currentItem.src}
              alt="Presentation"
              className="h- w-full object-cover transition duration-500 group-hover:scale-105"
            />

            {/* Badge - Same as upper */}
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-2 shadow-md backdrop-blur-xl">
              <PlayCircle className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">
                Presentation
              </span>
            </div>
          </div>

          {/* Dots + Button - Same as upper */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {galleryItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`transition-all duration-300 ${
                    currentIndex === index
                      ? "h-3 w-8 rounded-full bg-blue-600"
                      : "h-3 w-3 rounded-full bg-slate-300 hover:bg-blue-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition duration-300 hover:scale-105"
            >
              Next Showcase
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - Same UI, Content Tera */}
        <div className="w-full">
          <div className="rounded-3xl border border-blue-100 bg-white p-7 shadow-lg">
            <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">
              About My Work
            </span>

            <h3 className="mt-5 text-3xl font-bold leading-snug text-slate-800">
              Presentation & Work Showcase
            </h3>

            <p className="mt-5 text-base leading-7 text-slate-600">
              These presentation moments represent my journey of sharing ideas,
              discussing innovative solutions, and presenting development
              strategies for modern digital products and software systems.
            </p>

            {/* CURRENT QUOTE - Image ke sath change hoga */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <p className="text-sm leading-7 text-slate-700 italic">
                &quot;{currentItem.quote}&quot;
              </p>
            </div>

            {/* STATS - Same UI */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-5 text-center">
                <h4 className="text-2xl font-bold text-slate-800">10+</h4>
                <p className="mt-1 text-sm text-slate-600">Presentations</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-sky-50 px-4 py-5 text-center">
                <h4 className="text-2xl font-bold text-slate-800">Full Stack</h4>
                <p className="mt-1 text-sm text-slate-600">Development</p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-white px-4 py-5 text-center">
                <h4 className="text-2xl font-bold text-slate-800">Team Work</h4>
                <p className="mt-1 text-sm text-slate-600">Collaboration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Imagegalary;