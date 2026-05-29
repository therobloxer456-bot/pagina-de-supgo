import { Database, TrendingUp, AlertTriangle, FileText, CheckCircle2, ShoppingCart, UserCheck, ShieldCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '1',
      title: 'Proveedor carga su oferta',
      desc: 'Los proveedores asociados o sugeridos cargan su catálogo activo con precios vigentes, unidades de venta mínimos, ofertas especiales y disponibilidad en tiempo real.',
      badge: 'Productos & Precios',
      icon: Database,
      color: 'bg-indigo-50 border-indigo-100 text-indigo-600',
    },
    {
      num: '2',
      title: 'Comprador controla su stock',
      desc: 'El restaurante define los límites ideales para su cocina. Cargas el stock actual de tus ingredientes críticos, el stock mínimo de seguridad y el proveedor preferido.',
      badge: 'Stock de Seguridad',
      icon: UserCheck,
      color: 'bg-amber-50 border-amber-100 text-amber-600',
    },
    {
      num: '3',
      title: 'Suppgo detecta los faltantes',
      desc: 'De forma 100% automatizada, nuestro sistema analiza las diferencias y genera una alerta visual listando de forma agrupada qué productos están por debajo del mínimo.',
      badge: 'Detección Automática',
      icon: AlertTriangle,
      color: 'bg-rose-50 border-rose-100 text-rose-600',
    },
    {
      num: '4',
      title: 'Se consolida el pedido',
      desc: 'El comprador valida la sugerencia de compra, ajusta cantidades si es necesario y envía la orden estructurada de manera unificada a cada proveedor con un click.',
      badge: 'Orden Inteligente',
      icon: ShoppingCart,
      color: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    },
    {
      num: '5',
      title: 'Proveedor recibe y responde',
      desc: 'El proveedor recibe la orden formal, confirma la entrega, pacta remito y coordina el envío de manera transparente. Todo el historial queda almacenado sin perderse.',
      badge: 'Trazabilidad Total',
      icon: CheckCircle2,
      color: 'bg-teal-50 border-teal-100 text-teal-600',
    },
  ];

  return (
    <section id="como-funciona" className="py-20 bg-white border-b border-gray-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold text-brand-green bg-green-50 px-3.5 py-1 rounded-full uppercase tracking-wider">
            Arquitectura de Procesos
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 mt-4 leading-tight">
            Del faltante al pedido en segundos
          </h2>
          <p className="text-gray-500 mt-4 leading-relaxed font-medium">
            Conectamos proveedores y restaurantes para que comprar y vender suministros gastronómicos sea un proceso sin fricción, ordenado y predecible.
          </p>
        </div>

        {/* Vertical Steps Layout */}
        <div className="relative border-l-2 border-gray-100 pl-4 md:pl-8 ml-2 md:ml-12 space-y-12 max-w-4xl mx-auto">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="relative group">
                
                {/* Floating Number circle as timeline anchor */}
                <div className="absolute -left-[27px] md:-left-[43px] top-1.5 w-10 h-10 md:w-14 md:h-14 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center font-display font-black text-sm md:text-lg text-gray-400 group-hover:border-brand-green group-hover:text-brand-green group-hover:bg-green-50 transition-all shadow-sm">
                  {step.num}
                </div>

                {/* Step Content Card */}
                <div className="bg-white border border-gray-100/80 p-6 rounded-2xl md:rounded-3xl hover:border-gray-200 hover:shadow-lg transition-all">
                  
                  {/* Category Pill and Icon */}
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                    <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase bg-gray-50 px-2.5 py-1 rounded-md">
                      Paso {step.num} · {step.badge}
                    </span>
                    <div className={`p-2 rounded-xl border ${step.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display font-extrabold text-lg md:text-xl text-gray-900 group-hover:text-brand-green transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="text-sm md:text-base text-gray-600 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Process value footer banner */}
        <div className="mt-16 bg-gradient-to-r from-neutral-900 to-neutral-950 text-white rounded-3xl p-6 md:p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-brand-green/10 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-brand-green rounded-2xl text-white shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-base md:text-lg">Un sistema robusto y seguro</h4>
              <p className="text-xs text-neutral-400 max-w-md mt-0.5 leading-relaxed">
                Cada pedido, cada precio negociado y cada confirmación de tu proveedor se guardan mediante firmas de trazabilidad para que audites tus márgenes de ganancia con confianza.
              </p>
            </div>
          </div>

          <a 
            href="#simulador-stock" 
            className="w-full md:w-auto text-center bg-brand-green text-white font-bold text-xs px-6 py-4 rounded-xl hover:bg-emerald-600 shadow-md shadow-emerald-950/20 active:scale-98 transition-all whitespace-nowrap"
          >
            Probar Simulador Gratuito
          </a>
        </div>

      </div>
    </section>
  );
}
