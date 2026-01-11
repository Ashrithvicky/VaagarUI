import { Mail, Instagram, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-slate-200 py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        {/* Address */}
        <div className="text-sm">
          <p>Vaagar & Co Pvt Ltd</p>
          <p>Chennai, Tamil Nadu, India - 600001</p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-5">
          <a
            href="https://instagram.com"
            target="_blank"
            className="hover:text-primary transition"
          >
            <Instagram size={18} />
          </a>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="hover:text-primary transition"
          >
            <Phone size={18} />
          </a>

          <a
            href="mailto:contact@vaagar&co.com"
            className="hover:text-primary transition"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-xs text-slate-400">
          © 2026 Vaagar & Co. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
