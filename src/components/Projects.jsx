import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import leehome from "../assets/projects/leehome1.png";
import pharmaclosing from "../assets/projects/pharmacloasing1.png";
import mlle from "../assets/projects/mlle1.png";
import studymaterial from "../assets/projects/studymaterial1.png";
import admindashboard from "../assets/projects/admndashboard4.png";
import lightstore from "../assets/projects/lightwebsite.png";

const projects = [
  { id: 1, title: "Lee Home Packers and Movers", category: "Web Development", image: leehome },
  { id: 2, title: "Pharmaclosing", category: "Web Solutions", image: pharmaclosing },
  { id: 3, title: "Mlle Skin care website", category: "Web Development", image: mlle },
  { id: 4, title: "Study Material", category: "Web Solution", image: studymaterial },
  { id: 5, title: "Admin Dashboard", category: "Custom Software", image: admindashboard },
  { id: 6, title: "Light Store e-commerce", category: "Web Development", image: lightstore },
];

const Projects = () => {
  return (
    <section className="relative overflow-hidden rounded- border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 sm:p-7 shadow-xl">
      {/* Glow */}
      <div className="absolute -top-20 -left-16 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl" />

      <div className="relative z-10">
        {/* Heading - Chota */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-800">Featured Projects</h2>
            <p className="mt-1 text-xs text-slate-500">Full stack, dashboards & business websites</p>
          </div>
          <Link to="/project" className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700">
            View All <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Grid - Compact Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              {/* Image - Height kam */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h- w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute right-2 top-2">
                  <Link
                    to={`/project/${project.id}`}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-blue-600 shadow-sm backdrop-blur transition hover:bg-blue-600 hover:text-white"
                  >
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Content - Padding kam */}
              <div className="p-3.5">
                <span className="text- font-semibold uppercase tracking-widest text-blue-600">
                  {project.category}
                </span>
                <h3 className="mt-1 line-clamp-1 text- font-semibold leading-5 text-slate-800">
                  {project.title}
                </h3>

                <Link
                  to={`/project/${project.id}`}
                  className="mt-3 inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text- font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                >
                  View Details <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-6 text-center sm:hidden">
          <Link
            to="/project"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg"
          >
            View All Projects <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;