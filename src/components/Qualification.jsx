
import React from "react";

// University Images
import mdu from "../assets/mdu.jpeg";
import govtcollege from "../assets/mdu.jpeg";
import school from "../assets/school.jpg";

const Qualification = () => {
  const qualifications = [
    {
      id: 1,
      title: "Master of Computer Applications (MCA)",
      university: "Maharishi Dayanand University, Rohtak",
      image: mdu,
      year: "Post Graduation",
    },
    {
      id: 2,
      title: "Bachelor of Computer Applications (BCA)",
      university: "Govt College, Maharishi Dayanand University",
      image: govtcollege,
      year: "Graduation",
    },
    {
      id: 3,
      title: "12th - Science (Non Medical)",
      university: "Higher Secondary Education",
      image: school,
      year: "Senior Secondary",
    },
    {
      id: 4,
      title: "10th",
      university: "Secondary Education",
      image: school,
      year: "School Education",
    },
  ];

  return (
    <section className="w-full py-16 px-5 md:px-8 bg-gradient-to-b from-white via-blue-50 to-sky-100 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0047b3]">
            Qualifications
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#0047b3] to-[#0086ff] rounded-full mt-4"></div>

          <p className="text-gray-600 text-sm md:text-base mt-5 max-w-2xl leading-7">
            My academic journey and educational background in computer science,
            software development, and technology innovation.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-5">

          {qualifications.map((item) => (
            <div
              key={item.id}
              className="relative group bg-white/80 backdrop-blur-lg border border-blue-100 rounded-2xl p-5 overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300"
            >

              {/* Glow Effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

              <div className="relative z-10 flex items-center gap-5">

                {/* Image */}
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-[#0047b3] to-[#0086ff] p-[2px]">
                  <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">

                  {/* Label */}
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#0057b8] text-[11px] font-medium">
                    {item.year}
                  </span>

                  {/* Title */}
                  <h3 className="text-base md:text-lg font-medium text-[#003380] mt-3 leading-snug">
                    {item.title}
                  </h3>

                  {/* University */}
                  <p className="text-gray-500 mt-2 text-sm leading-6">
                    {item.university}
                  </p>
                </div>
              </div>

              {/* Bottom Border Effect */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#0047b3] via-[#0086ff] to-cyan-400 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Qualification;
