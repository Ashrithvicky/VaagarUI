import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Home from "../sections/Home";
import Events from "../sections/Events";
import Packages from "../sections/Packages";
import RecentPlanning from "../sections/RecentPlanning";

export default function MainLayout() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <Navbar />

      <main>
        <Home />
        <Events />
        <Packages />
        <RecentPlanning />
      </main>

      <Footer />
    </div>
  );
}
