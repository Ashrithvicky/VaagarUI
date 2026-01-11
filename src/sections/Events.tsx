import eventsBg from "../assets/EventsBg.png";

const events = [
  "Marriage",
  "Birthday Parties",
  "Baby Showers",
  "Engagement",
  "Success Parties",
];

export default function Events() {
  return (
    <section
      id="events"
      className="min-h-screen pt-20 flex items-center justify-center text-white bg-cover bg-center relative"
      style={{ backgroundImage: `url(${eventsBg})` }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-6xl w-full px-6 text-center">
        <h2 className="text-4xl font-semibold mb-10">Our Events</h2>

        {/* SAME GRID STYLE — RESPONSIVE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {events.map((event) => (
            <div
              key={event}
              className="
                backdrop-blur-md bg-white/10
                border border-white/20
                rounded-2xl
                py-6 px-4
                text-sm font-medium
                shadow-lg
                hover:scale-105 hover:bg-white/20
                transition-all duration-300
              "
            >
              {event}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
