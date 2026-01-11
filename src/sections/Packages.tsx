import packagesBg from "../assets/PackagesBg.png";

const packages = [
  {
    title: "Basic",
    price: "₹25,000",
    features: [
      "Stage Decoration",
      "Photography",
      "Basic Lighting",
      "2 Staff Support",
    ],
  },
  {
    title: "Intermediate",
    price: "₹50,000",
    features: [
      "Premium Stage Setup",
      "Photography + Videography",
      "Advanced Lighting",
      "4 Staff Support",
      "Custom Theme",
    ],
    highlight: true,
  },
  {
    title: "Grand Package",
    price: "₹90,000",
    features: [
      "Luxury Stage Design",
      "Drone Shoot",
      "Cinematic Video",
      "Live Streaming",
      "Unlimited Staff",
    ],
  },
];

export default function Packages() {
  return (
    <section
      id="packages"
      className="min-h-screen pt-20 flex items-center justify-center text-white bg-cover bg-center relative"
      style={{ backgroundImage: `url(${packagesBg})` }}
    >
      <div className="absolute inset-0 bg-slate-900/75"></div>

      <div className="relative z-10 max-w-6xl w-full px-6">
        <h2 className="text-4xl font-semibold text-center mb-12">
          Our Packages
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className={`
                backdrop-blur-md bg-white/10
                border border-white/20
                rounded-2xl p-8 text-center
                shadow-xl transition-all duration-300
                hover:scale-105 hover:bg-white/20
                ${pkg.highlight ? "scale-110 border-primary" : ""}
              `}
            >
              <h3 className="text-2xl font-semibold mb-2">{pkg.title}</h3>
              <p className="text-primary text-xl font-bold mb-6">
                {pkg.price}
              </p>

              <ul className="space-y-2 text-sm text-slate-200">
                {pkg.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>

              <button className="mt-6 bg-primary px-6 py-2 rounded-full text-sm">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
