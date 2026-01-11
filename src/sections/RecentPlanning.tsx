import recentBg from "../assets/RecentPlanningBg.png";

const recentEvents = [
  {
    title: "Baby Shower",
    date: "10/01/2026",
    package: "Intermediate",
    location: "Chennai",
  },
  {
    title: "Marriage Ceremony",
    date: "05/01/2026",
    package: "Grand Package",
    location: "Coimbatore",
  },
  {
    title: "Birthday Party",
    date: "28/12/2025",
    package: "Basic",
    location: "Madurai",
  },
  {
    title: "Engagement Event",
    date: "15/12/2025",
    package: "Intermediate",
    location: "Trichy",
  },
];

export default function RecentPlanning() {
  return (
    <section
      id="recent-planning"
      className="min-h-screen pt-20 flex items-center justify-center text-white bg-cover bg-center relative"
      style={{ backgroundImage: `url(${recentBg})` }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-6xl w-full px-6">
        <h2 className="text-4xl font-semibold text-center mb-12">
          Recent Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentEvents.map((event) => (
            <div
              key={event.title}
              className="
                backdrop-blur-md bg-white/10
                border border-white/20
                rounded-2xl p-5
                shadow-lg
                hover:scale-105 hover:bg-white/20
                transition-all duration-300
              "
            >
              <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
              <p className="text-sm text-slate-200">📅 {event.date}</p>
              <p className="text-sm text-slate-200">📦 {event.package}</p>
              <p className="text-sm text-slate-200">📍 {event.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
