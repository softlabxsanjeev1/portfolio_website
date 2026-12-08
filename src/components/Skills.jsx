import React from "react";
import html from "../assets/images/html.png";
import css from "../assets/images/css.jpeg";
import tailwindcss from "../assets/images/tailwaind.jpeg";
import javascript from "../assets/images/javascript.png";
import react from "../assets/images/react.png";
import nextjs from "../assets/images/nextjs.png";
import nodejs from "../assets/images/nodejs.png";
import express from "../assets/images/expressjs.png";
import mongodb from "../assets/images/mongodb.png";
import sql from "../assets/images/mysql.png";
import postgres from "../assets/images/postgress.png";
import docker from "../assets/images/docker.png";
import github from "../assets/images/github.png";
import vps from "../assets/images/vps.jpeg";
import { FaArrowRight } from "react-icons/fa";


const Skills = () => {
  const techStack = [
    html,
    css,
    tailwindcss,
    javascript,
    react,
    nextjs,
    nodejs,
    express,
    mongodb,
    sql,
    postgres,
    docker,
    github,
    vps,
  ];

  const skillGroups = [
    {
      title: "Microcontrollers",
      skills: [
        "Arduino Uno",
        "ESP32",
        "ESP8266",
        "STM32 Fundamentals",
        "Microcontroller Programming",
        "GPIO & PWM",
        "UART, SPI & I2C",
      ],
    },
    {
      title: "Embedded Systems",
      skills: [
        "Embedded C / C++",
        "Firmware Development",
        "Firmware Debugging",
        "Sensor Integration",
        "Actuator Control",
        "Hardware Interfacing",
        "Electronic Prototyping",
      ],
    },
    {
      title: "Robotics & Automation",
      skills: [
        "Robotics Development",
        "IoT Solutions",
        "Hardware-Software Integration",
        "Motor Control",
        "Automation Systems",
        "Robotics Projects",
        "Real-World Problem Solving",
      ],
    },
    {
      title: "Teaching & Training",
      skills: [
        "Robotics Teaching",
        "Student Training",
        "Faculty Training",
        "Practical Workshops",
        "Project Mentoring",
        "STEM Education",
        "Technical Demonstrations",
      ],
    },
    {
      title: "Professional Skills",
      skills: [
        "Team Leadership",
        "Project Management",
        "Research & Development",
        "Problem Solving",
        "System Design",
        "Technical Documentation",
        "Project Planning",
      ],
    },
     {
      title: "Frontend Development",
      skills: [
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "JavaScript",
        "React.js",
        "Next.js",
        "Responsive Design",
        "UI Development",
      ],
    },
    {
      title: "Backend Development",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Authentication",
        "Server Architecture",
        "API Integration",
        "MERN Stack",
      ],
    },
    {
      title: "Database & Deployment",
      skills: [
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Database Design",
        "Query Optimization",
        "Docker",
        "Git & GitHub",
        "VPS Deployment",
        "SEO",
      ],
    },
  ];

  return (
    <section className="w-full py-16 px-5 md:px-8 bg-gradient-to-b from-white via-blue-50 to-sky-100 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#0047b3]">
            Skills & Expertise
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-[#0047b3] to-[#0086ff] rounded-full mt-4"></div>

          <p className="text-gray-600 text-sm md:text-base mt-5 max-w-3xl leading-7">
  My expertise covers{" "}
  <span className="text-[#0047b3] font-semibold">
    full-stack software development
  </span>
  ,{" "}
  <span className="text-[#0047b3] font-semibold">robotics</span>,{" "}
  <span className="text-[#0047b3] font-semibold">embedded systems</span>,{" "}
  <span className="text-[#0047b3] font-semibold">
    microcontroller programming
  </span>
  ,{" "}
  <span className="text-[#0047b3] font-semibold">
    hardware integration
  </span>
  , and{" "}
  <span className="text-[#0047b3] font-semibold">
    technical education
  </span>
  . I enjoy building{" "}
  <span className="text-[#0047b3] font-medium">
    practical technology solutions
  </span>{" "}
  that connect software with{" "}
  <span className="text-[#0047b3] font-semibold">
    real-world hardware applications
  </span>
  .
</p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="relative group bg-white/85 backdrop-blur-lg border border-blue-100 rounded-2xl p-5 overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300"
            >

              {/* Hover Glow */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-blue-100/50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

              <div className="relative z-10">

                <h3 className="text-base font-semibold text-[#003b99] mb-4">
                  {group.title}
                </h3>

                <ul className="space-y-3">
                  {group.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="flex items-start gap-2.5 text-gray-600 text-sm"
                    >
                      <FaArrowRight className="text-[#0086ff] text-[11px] mt-1 shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Bottom Border */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#0047b3] via-[#0086ff] to-cyan-400 opacity-0 group-hover:opacity-100 transition duration-300"></div>

            </div>
          ))}

        </div>

        {/* Technology Stack */}
        <div className="mt-16">

          <div className="mb-7">
            <h3 className="text-xl md:text-2xl font-semibold text-[#003b99]">
              Technology Stack
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Technologies and tools I work with.
            </p>
          </div>

          <div className="overflow-hidden relative">

            <div className="flex gap-5 animate-marquee whitespace-nowrap w-max">

              {[...techStack, ...techStack].map((tech, index) => (
                <div
                  key={index}
                  className="min-w-[75px] sm:min-w-[85px] h-[75px] sm:h-[85px] bg-white/85 border border-blue-100 rounded-2xl shadow-sm flex items-center justify-center hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <img
                    src={tech}
                    alt="Technology"
                    className="w-11 h-11 object-contain"
                  />
                </div>
              ))}

            </div>
          </div>
        </div>

      </div>

      {/* Marquee Animation */}
      <style>
        {`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .animate-marquee {
            animation: marquee 25s linear infinite;
          }

          .animate-marquee:hover {
            animation-play-state: paused;
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-marquee {
              animation: none;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Skills;
