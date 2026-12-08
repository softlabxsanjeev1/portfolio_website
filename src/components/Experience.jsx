import React from "react";
import leehome from "../assets/company/leehomepackersandmovers.jpeg";
import softlabx from "../assets/company/softlax.jpeg";
import arcoders from "../assets/company/arcoders.jpeg";
import rancholabs from "../assets/company/rancholabs.png";

const experiences = [
  {
    id: 1,
    company: "RanchoLabs",
    location: "Vidya Devi Jindal School, Hisar",
    role: "Robotics Instructor",
    duration: "Present",
    image: rancholabs,
    description:
      "Working as a Robotics Instructor at Vidya Devi Jindal School through RanchoLabs, focusing on robotics education, practical learning, and technology innovation. Developing and guiding students through hands-on projects using microcontrollers, embedded systems, sensors, and electronic components. Working on innovative projects that solve real-world problems, along with designing and developing robotics models for school-level competitions and exhibitions.",
    skills: [
      "Robotics & Automation",
      "Arduino & ESP32",
      "Microcontrollers",
      "Embedded Systems",
      "IoT Projects",
      "Sensors & Actuators",
      "Project Development",
      "Competition Projects",
    ],
  },
  {
    id: 2,
    company: "Arcoders",
    role: "Software Developer",
    duration: "02-2025 to 05-2026",
    image: arcoders,
    description:
      "Building modern full-stack applications, custom software systems, and business websites. Worked on scalable dashboards, analytics platforms, admin panels, and custom business solutions for multiple industries.",
    skills: [
      "MERN Stack",
      "Team Leadership",
      "Problem Solving",
      "Custom Software",
    ],
  },
  {
    id: 3,
    company: "Lehhome Packers & Movers",
    role: "Software Developer",
    duration: "10-2024 to 01-2025",
    image: leehome,
    description:
      "Developed and maintained business management software, quotation systems, CRM tools, and operational dashboards to improve workflow efficiency and business automation.",
    skills: ["React.js", "Node.js", "CRM", "Dashboard Development"],
  },
  {
    id: 4,
    company: "Softlabx",
    role: "Software Development Intern",
    duration: "10-2022 to 06-2024",
    image: softlabx,
    description:
      "Started my professional development journey as a software development intern, working on frontend and backend applications, APIs, dashboards, and real-world business projects using modern JavaScript technologies.",
    skills: ["JavaScript", "React.js", "Node.js", "MongoDB"],
  },
];

const Experience = () => {
  return (
    <section className="w-full py-16 px-5 md:px-8 bg-gradient-to-b from-white via-blue-50 to-sky-100 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0047b3]">
            Experience
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#0047b3] to-[#0086ff] rounded-full mt-4"></div>

          <p className="text-gray-600 text-sm md:text-base mt-5 max-w-3xl leading-7">
            Professional experience in software development, robotics,
            embedded systems, automation, and technology innovation.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-5">

          {experiences.map((item) => (
            <div
              key={item.id}
              className="relative group bg-white/85 backdrop-blur-lg border border-blue-100 rounded-2xl p-5 md:p-6 overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300"
            >

              {/* Hover Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

              <div className="relative z-10 flex flex-col sm:flex-row gap-5">

                {/* Company Logo */}
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-[#0047b3] to-[#0086ff] p-[2px]">
                  <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center overflow-hidden">

                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.company}
                        className="w-12 h-12 object-contain"
                      />
                    ) : (
                      <span className="text-2xl font-semibold text-[#0057b8]">
                        R
                      </span>
                    )}

                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">

                  {/* Company and Duration */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">

                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                        Company
                      </p>

                      <h3 className="text-lg md:text-xl font-semibold text-[#003380]">
                        {item.company}
                      </h3>

                      {item.location && (
                        <p className="text-sm text-gray-500 mt-1">
                          {item.location}
                        </p>
                      )}

                      <span className="inline-block mt-2 px-3 py-1 rounded-full bg-blue-50 text-[#0057b8] text-xs font-medium">
                        {item.role}
                      </span>
                    </div>

                    <span className="bg-blue-50 border border-blue-100 text-[#0047b3] px-4 py-2 rounded-xl text-xs font-medium w-fit shrink-0">
                      {item.duration}
                    </span>

                  </div>

                  {/* Description */}
                  <p className="text-gray-600 mt-4 text-sm leading-7">
                    {item.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.skills?.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-full text-xs font-medium text-gray-600 hover:bg-blue-50 hover:border-blue-200 hover:text-[#0057b8] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </div>

              {/* Bottom Border */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#0047b3] via-[#0086ff] to-cyan-400 opacity-0 group-hover:opacity-100 transition duration-300"></div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;
