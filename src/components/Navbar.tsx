import React, { useState } from 'react';
import { ChefHat, ClipboardCheck, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#por-que-suppgo', label: 'Por Qué' },
    { href: '#como-funciona', label: 'Cómo Funciona' },
    { href: '#simulador-stock', label: 'Simulador' },
    { href: '#beneficios', label: 'Beneficios' },
    { href: '#contacto', label: 'Contacto' }
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 py-3 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Suppgo Premium Recreated Logo */}
        <a href="#" className="flex items-center gap-1.5 group select-none">
          <div className="relative flex items-center">
            {/* Chef hat on top left */}
            <div className="absolute -top-5 -left-1 transform -rotate-12 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-8">
              <ChefHat className="w-6 h-6 text-gray-800 fill-white stroke-[1.8]" />
              <div className="absolute -bottom-0.5 left-1 w-4 h-1 bg-brand-orange/80 rounded-full blur-[0.5px]"></div>
            </div>
            
            {/* Brand Name */}
            <span className="font-display font-bold text-2xl tracking-normal text-gray-800 pt-1 pl-4 ml-1">
              supp<span className="text-brand-orange">go</span>
            </span>
          </div>

          <div className="flex items-center gap-1 ml-0.5 bg-green-50 px-1.5 py-0.5 rounded-full border border-green-100">
            <ClipboardCheck className="w-5 h-5 text-brand-green stroke-[2.2]" />
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-sm font-medium text-gray-600 hover:text-brand-green transition-colors py-1.5 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-green after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm font-semibold text-gray-700 hover:text-brand-green transition-colors px-4 py-2"
          >
            Soporte
          </a>
          <a
            href="#"
            className="flex items-center gap-1.5 bg-brand-green text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:bg-emerald-600 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            Registrar mi Restaurante
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-600 hover:text-brand-green transition-colors focus:outline-none"
          aria-label="Abrir menú"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl py-6 px-6 flex flex-col gap-4 animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-base font-semibold text-gray-700 hover:text-brand-green transition-colors py-2 border-b border-gray-50"
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-4">
            <a
              href="#"
              className="text-center text-sm font-semibold text-gray-700 hover:text-brand-green py-2.5 transition-colors border border-gray-200 rounded-xl"
            >
              Soporte Ventas
            </a>
            <a
              href="#"
              className="text-center bg-brand-green text-white text-sm font-semibold py-3 rounded-xl shadow-md hover:bg-emerald-600 active:scale-95 transition-all"
            >
              Registrar mi Restaurante
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
