import { Satellite, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Live Map", href: "#map" },
    { label: "Forecast", href: "#forecast" },
    { label: "Alerts", href: "#alerts" },
    { label: "About", href: "#about" },
    { label: "Profile", href: "#profile" }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const sectionId = href.replace("#", "");
    const section = document.getElementById(sectionId);

    if (section) {
      e.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/95 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link
              to="/"
              className="flex items-center justify-center w-9 h-9 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
              title="Back to landing page"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="flex items-center space-x-2">
              <Satellite className="h-8 w-8 text-blue-400" />
              <div>
                <h1 className="text-xl font-bold text-white">OrbitAir</h1>
                <p className="text-xs text-blue-300">Powered by NASA TEMPO</p>
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-end gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`flex items-center justify-center gap-2 rounded-md px-3 h-9 text-sm font-medium transition-colors hover:text-white hover:bg-gray-800 cursor-pointer ${
                  location.hash === item.href ? "text-white bg-gray-800" : "text-gray-300"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
