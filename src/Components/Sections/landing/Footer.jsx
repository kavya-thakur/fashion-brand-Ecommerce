import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-white text-neutral-900 overflow-hidden border-t  border-neutral-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP SECTION */}
        <div className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Link to="/" className="inline-block">
              <h1 className="text-3xl font-serif tracking-tighter">KAVYASS</h1>
            </Link>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-[240px]">
              Modern luxury label defined by minimal silhouettes and timeless
              craftsmanship.
            </p>
          </motion.div>

          {/* NAVIGATION GROUPS */}
          <FooterColumn
            title="Shop"
            links={[
              { label: "Women's Wear", to: "/women" },
              { label: "Men's Wear", to: "/men" },
            ]}
          />

          <FooterColumn
            title="Collections"
            links={[
              { label: "Ready to Wear", to: "/#readytowear" },
              { label: "Summer '26", to: "/#new-collection" },
            ]}
          />

          <FooterColumn
            title="Client Service"
            links={[
              { label: "Contact Us", to: "/contact" },
              { label: "Shipping & Delivery", to: "/shipping" },
              { label: "Returns & Exchanges", to: "/returns" },
            ]}
          />
        </div>

        {/* MIDDLE LINE */}
        <div className="h-px w-full bg-neutral-100" />

        {/* COPYRIGHT SECTION */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] uppercase tracking-widest text-neutral-400 font-medium">
          <p>© 2026 Kavyass Studio</p>

          <div className="flex gap-8">
            <FooterLegal label="Privacy" to="/privacy" />
            <FooterLegal label="Terms" to="/terms" />
            <FooterLegal label="Cookies" to="/cookies" />
          </div>
        </div>
      </div>

      {/* GIANT EDITORIAL TEXT - The "Layout Breaker" Fixed */}
      <div className="w-full overflow-hidden select-none pointer-events-none mt-4 ">
        <motion.h3 className="text-[clamp(4rem,22vw,20rem)] leading-[0.8] text-neutral-800 font-bold text-center tracking-tighter">
          KAVYASS
        </motion.h3>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col gap-5">
      <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-900">
        {title}
      </h4>
      <ul className="flex flex-col gap-3">
        {links.map((link, i) => (
          <li key={i}>
            <Link
              to={link.to}
              className="text-sm text-neutral-500 hover:text-black transition-colors duration-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterLegal({ label, to }) {
  return (
    <Link to={to} className="hover:text-black transition-colors">
      {label}
    </Link>
  );
}
