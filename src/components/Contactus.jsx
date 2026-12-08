import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "sanjeevyaadav28520@gmail.com",
    href: "mailto:sanjeevyaadav28520@gmail.com",
  },
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    value: "Sanjeev Kumar",
    href: "https://www.linkedin.com/in/sanjeev28kumar/",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 9518812310",
    href: "https://wa.me/9518812310",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Delhi, India",
    href: "https://maps.google.com/?q=Delhi",
  },
];

const Contactus = () => {
  return (
    <section className="relative overflow-hidden rounded- border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 sm:p-8 shadow-xl">
      {/* Glow */}
      <div className="absolute -top-20 -left-16 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl" />

      <div className="relative z-10">
        {/* Heading */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            Contact Me
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600">
            Let’s connect and discuss your project, software idea, or business requirements. Available for freelance & full stack work.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((item, i) => {
            const Icon = item.icon;
            return (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text- font-semibold uppercase tracking-widest text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 truncate text- font-semibold text-slate-800 group-hover:text-blue-600">
                    {item.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/70 p-4 backdrop-blur border border-blue-100">
          <p className="text-sm font-medium text-slate-600">
            Open for collaboration & freelance projects.
          </p>
          <a
            href="mailto:sanjeevyaadav28520@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:scale-[1.02]"
          >
            <Mail size={14} /> Send Email
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contactus;