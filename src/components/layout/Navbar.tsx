import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '@/constants';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | undefined>(undefined);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenMenu(undefined);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services', dropdown: true, id: 'services' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top Utility Bar */}
      <div className="bg-brand-navy text-white px-6 md:px-10 py-2 flex justify-between items-center text-[9px] sm:text-[10px] md:text-xs font-semibold tracking-widest">
        <div className="flex gap-4 md:gap-6">
          <span className="hidden xs:inline">24/7 Dispatch</span>
          <span className="inline xs:hidden">24/7</span>
          <span className="hidden sm:inline">Licensed & Insured #79936</span>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="text-brand-orange animate-pulse">●</span> 
          <span className="hidden xs:inline">Available in El Paso & Areas</span>
          <span className="inline xs:hidden">El Paso</span>
        </div>
      </div>

      <nav 
        className={cn(
          "transition-all duration-300 border-b border-gray-200",
          isScrolled 
            ? "bg-white py-2 md:py-3 shadow-lg" 
            : "bg-white py-4 md:py-6"
        )}
      >
        <div className="section-container flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0" onClick={() => { setIsMobileMenuOpen(false); setOpenMenu(undefined); }}>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-navy flex items-center justify-center rounded-none relative overflow-hidden">
              <div className="w-0 h-0 border-l-[8px] md:border-l-[10px] border-l-transparent border-r-[8px] md:border-r-[10px] border-r-transparent border-b-[12px] md:border-b-[15px] border-b-brand-orange mb-1"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black leading-none tracking-tighter uppercase text-brand-navy">
                Innovative<span className="text-brand-orange">Plumbing</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6 xl:gap-8 font-black text-sm tracking-widest text-brand-navy/60">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.dropdown ? (
                    <NavigationMenu value={openMenu} onValueChange={setOpenMenu}>
                      <NavigationMenuList>
                        <NavigationMenuItem value={link.id}>
                          <NavigationMenuTrigger className="bg-transparent hover:bg-transparent text-sm font-black p-0 h-auto tracking-widest hover:text-brand-orange transition-colors">
                            {link.name}
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] rounded-none">
                              {SERVICES.map((service) => (
                                <li key={service.id}>
                                  <NavigationMenuLink asChild>
                                    <Link
                                      to={`/services/${service.id}`}
                                      className="block select-none space-y-1 p-3 leading-none no-underline outline-none transition-colors hover:bg-brand-gray-light hover:text-brand-orange border border-transparent hover:border-gray-200"
                                      onClick={() => {
                                        setOpenMenu(undefined);
                                        // Force close even if background processes are slow
                                        setTimeout(() => setOpenMenu(undefined), 10);
                                      }}
                                    >
                                      <div className="text-xs font-black tracking-wider">{service.title}</div>
                                      <p className="line-clamp-2 text-[10px] leading-snug text-muted-foreground tracking-tight">
                                        {service.shortDescription}
                                      </p>
                                    </Link>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                              <li className="col-span-full border-t border-gray-100 pt-2">
                                <NavigationMenuLink asChild>
                                  <Link 
                                    to="/services" 
                                    className="text-xs font-black text-brand-orange hover:underline block p-2 tracking-widest"
                                    onClick={() => setOpenMenu(undefined)}
                                  >
                                    View all services &rarr;
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                      </NavigationMenuList>
                    </NavigationMenu>
                  ) : (
                    <Link 
                      to={link.path}
                      className={cn(
                        "transition-colors hover:text-brand-orange",
                        location.pathname === link.path && "text-brand-orange border-b-2 border-brand-orange"
                      )}
                      onClick={() => setOpenMenu(undefined)}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-500 font-bold tracking-widest leading-none mb-1">Book Fast</span>
              <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} className="text-lg font-black text-brand-navy hover:text-brand-orange transition-colors leading-none tracking-tighter">
                {CONTACT_INFO.phone}
              </a>
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-brand-orange"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8 md:w-10 md:h-10" /> : <Menu className="w-8 h-8 md:w-10 md:h-10" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl animate-in slide-in-from-top duration-300 rounded-none border-t border-gray-100 max-h-[calc(100vh-100px)] overflow-y-auto">
            <nav className="container mx-auto px-6 py-10 flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path}
                  className="text-3xl md:text-5xl font-black text-brand-navy tracking-tighter"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-gray-100" />
              <div className="space-y-6">
                <a href={`tel:${CONTACT_INFO.phone.replace(/-/g, '')}`} className="flex items-center gap-4 text-2xl md:text-3xl font-black text-brand-navy tracking-tighter">
                  <Phone className="w-8 h-8 text-brand-orange" />
                  {CONTACT_INFO.phone}
                </a>
                <Button size="lg" className="w-full bg-brand-orange text-white py-10 text-base md:text-lg font-black tracking-widest rounded-none" asChild>
                  <Link to="/contact">Request Estimate</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </nav>
    </header>
  );
}
