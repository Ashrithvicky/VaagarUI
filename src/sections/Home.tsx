import homeBg from "../assets/HomeBg.png";
import { Link } from "react-scroll";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-cover bg-center relative"
      style={{ backgroundImage: `url(${homeBg})` }}
    >
      {/* Dark cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0a1f]/95 via-[#1a1230]/70 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="max-w-xl">
          <h1 className="text-slate-100 text-5xl md:text-6xl font-extrabold leading-tight mb-4">
            Turning Your Special Days<br />Into Timeless Stories
          </h1>

          <p className="text-primary font-semibold mb-2">
            Welcome to Vaagar & Co
          </p>

          <p className="text-slate-200 mb-8">
            We plan, design, and execute breathtaking celebrations —
            so you enjoy moments that last a lifetime.
          </p>

          <div className="flex gap-4">
            <Link
              to="events"
              smooth
              duration={50}
              offset={-80}
              className="cursor-pointer bg-primary text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-indigo-600 transition"
            >
              Explore Events
            </Link>

            <Link
              to="packages"
              smooth
              duration={50}
              offset={-80}
              className="cursor-pointer border border-white/30 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/10 transition"
            >
              View Packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
