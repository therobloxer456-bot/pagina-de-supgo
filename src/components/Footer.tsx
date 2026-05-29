import React, { useState } from 'react';
import { ChefHat, ClipboardCheck, Mail, Globe, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setNewsletterSubscribed(true);
      setEmailInput('');
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-neutral-900 text-white pt-20 pb-8 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Banner with CTA on top of footer */}
        <div className="bg-gradient-to-r from-brand-orange to-amber-500 rounded-3xl p-8 md:p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl text-center lg:text-left relative overflow-hidden">
          {/* Subtle decorations */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
          
          <div className="max-w-xl">
            <span className="text-[11px] font-extrabold tracking-widest text-neutral-900 bg-white px-3 py-1 rounded-full uppercase">
              COMIENZO SIN RIESGO
            </span>
            <h3 className="font-display font-black text-white text-3xl md:text-4xl mt-4 leading-tight">
              ¿Listo para ordenar las compras de tu restaurante?
            </h3>
            <p className="text-orange-50 text-sm md:text-base mt-2 font-medium">
              Sumate gratis hoy. No requerimos tarjeta de crédito ni integraciones complejas para empezar a simular y cotizar.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <a 
              href="#" 
              className="w-full sm:w-auto text-center bg-white text-brand-orange font-bold text-sm px-8 py-4 rounded-xl shadow-lg hover:bg-neutral-50 active:scale-95 transition-all"
            >
              Registrar Restaurante
            </a>
            <a 
              href="#" 
              className="w-full sm:w-auto text-center border border-white/40 text-white hover:bg-white/10 font-bold text-sm px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Soporte de Ventas
            </a>
          </div>
        </div>

        {/* Brand details and links grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-neutral-800">
          
          {/* Column 1: Suppgo Brand Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-1.5 select-none">
              <div className="relative flex items-center">
                <div className="absolute -top-5 -left-1 transform -rotate-12">
                  <ChefHat className="w-6 h-6 text-white fill-neutral-900 stroke-[1.8]" />
                </div>
                <span className="font-display font-bold text-2xl tracking-normal text-white pt-1 pl-4 ml-1">
                  supp<span className="text-brand-orange">go</span>
                </span>
              </div>
              <div className="flex items-center gap-1 ml-0.5 bg-neutral-800 px-1.5 py-0.5 rounded-full border border-neutral-700">
                <ClipboardCheck className="w-5 h-5 text-brand-green stroke-[2.2]" />
              </div>
            </div>

            <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
              Suppgo es la plataforma líder de abastecimiento gastronómico en la nube. 
              Ayudamos a restaurantes, bares, cafeterías y catering a reducir sus costos de proveedores, automatizar reposiciones críticas y ordenar toda su gestión de compras sin chats perdidos.
            </p>

            {/* Direct Contact info */}
            <div className="space-y-2 text-xs md:text-sm text-neutral-300 font-medium">
              <a 
                href="mailto:suppgo@suppgo.com" 
                className="flex items-center gap-2.5 hover:text-brand-green transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-brand-orange" />
                <span>suppgo@suppgo.com</span>
              </a>
              <div className="flex items-center gap-2.5 w-fit">
                <Globe className="w-4 h-4 text-brand-orange" />
                <span>Soporte 24/7 disponible</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation quick links */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-brand-orange">
              Aeronavegación
            </h4>
            <div className="grid grid-cols-1 gap-2 text-xs md:text-sm text-neutral-400">
              <a href="#" className="hover:text-white transition-colors">Inicio</a>
              <a href="#por-que-suppgo" className="hover:text-white transition-colors">Por Qué Elegirnos</a>
              <a href="#como-funciona" className="hover:text-white transition-colors">Cómo Funciona</a>
              <a href="#simulador-stock" className="hover:text-white transition-colors">Simulador Gastro</a>
              <a href="#beneficios" className="hover:text-white transition-colors">Beneficios de Ahorro</a>
              <a href="#" className="hover:text-white transition-colors">Documentación de APIs</a>
            </div>
          </div>

          {/* Column 3: Newsletter Sign-up */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-brand-orange">
              Novedades del Abasto
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Recibí informes de mercado sobre precios de verduras, carne y abasto general de forma semanal. Cero spam.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="tu@restaurant.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="bg-neutral-800 border border-neutral-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-brand-green flex-1 transition-colors"
              />
              <button
                type="submit"
                className="bg-brand-green hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                Sumarme
              </button>
            </form>

            {newsletterSubscribed && (
              <span className="text-[10px] text-brand-green font-bold animate-pulse">
                ✓ Te has suscrito al boletín de Suppgo correctamente.
              </span>
            )}
          </div>

        </div>

        {/* Footer bottom details and compliance branding */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-1">
            <span>© {currentYear} Suppgo Technologies Inc. Todos los derechos reservados.</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-neutral-300 transition-colors">Términos de Servicio</a>
            <span>·</span>
            <a href="#" className="hover:text-neutral-300 transition-colors">Políticas de Privacidad</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
