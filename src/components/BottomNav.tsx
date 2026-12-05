import { Home, Briefcase, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const BottomNav = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "servicos", "contato"];
      const scrollPos = window.scrollY + window.innerHeight / 2;

      for (const id of sections) {
        const el = document.getElementById(id === "home" ? "hero" : id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "HOME", icon: Home, href: "#hero" },
    { id: "servicos", label: "SERVIÇOS", icon: Briefcase, href: "#servicos" },
    { id: "contato", label: "CONTATO", icon: MessageCircle, href: "https://wa.me/5561993086986?text=Ol%C3%A1%20venho%20atrav%C3%A9s%20do%20site%20Krya%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20cria%C3%A7%C3%A3o%20de%20sites-saas-sistemas." },
  ];

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-primary/20"
      style={{
        boxShadow: "0 -4px 20px hsl(15 52% 47% / 0.18)",
      }}
    >
      <div className="flex items-center justify-around max-w-md mx-auto py-2">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          const isExternal = item.href.startsWith("http");

          const content = (
            <div className="flex flex-col items-center gap-1 py-1 px-4 relative">
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -top-2 w-8 h-0.5 bg-primary rounded-full"
                  style={{
                    boxShadow: "0 0 8px hsl(15 52% 47% / 0.7)",
                  }}
                />
              )}
              <item.icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              />
              <span
                className={`text-[10px] font-heading font-semibold tracking-wider transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </span>
            </div>
          );

          if (isExternal) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer"
              >
                {content}
              </a>
            );
          }

          return (
            <a
              key={item.id}
              href={item.href}
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(item.href.replace("#", ""));
                el?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {content}
            </a>
          );
        })}
      </div>
    </motion.nav>
  );
};

export default BottomNav;
