import { TrendingDown, Users, ShieldAlert, Cpu, HeartHandshake, FileCheck, Landmark, BarChart3, Receipt, Users2 } from 'lucide-react';

export default function BentoBenefits() {
  const benefits = [
    {
      icon: Landmark,
      title: 'Ahorro Garantizado en Proveedores',
      desc: 'Nuestros clientes ahorran entre un 15% y un 25% de su gasto corriente. Al centralizar los catálogos de competencia, podés comprar el mismo cajón de tomates o bidón de aceite en el proveedor que ofrece el mejor precio hoy, sin perder horas comparando a mano.',
      tag: 'FINANZAS',
      accent: 'border-l-4 border-l-brand-green bg-emerald-50/10'
    },
    {
      icon: ShieldAlert,
      title: 'Detección de Subas Silenciosas',
      desc: '¿Cuántas veces te cambiaron el precio en el remito sin avisarte? Suppgo audita el historial de precios de todos tus pedidos de forma automática y te alerta visualmente si un distribuidor aumentó un ingrediente por encima del promedio habitual.',
      tag: 'CONTROL DE COSTOS',
      accent: 'border-l-4 border-l-brand-orange bg-orange-50/10'
    },
    {
      icon: HeartHandshake,
      title: 'Adiós a las Discusiones de Cocina',
      desc: 'Se terminaron los "yo pensé que habías pedido papa" o "el proveedor me dijo que sí le mandé el mensaje". En Suppgo, cada orden de compra genera un PDF con fecha, hora y cantidades que se envía directamente. Trazabilidad legal y comercial absoluta.',
      tag: 'OPERACIONES',
      accent: 'border-l-4 border-l-blue-500 bg-blue-50/5'
    },
    {
      icon: Users2,
      title: 'Manejo de Roles Gastronómicos',
      desc: 'Organizá tu equipo con seguridad según el flujo de tu restaurante: El personal de depósito o cocina registra el stock teórico actual, el comprador consolida y elige proveedores óptimos, y finanzas o gerencia aprueba la facturación. Cero fugas de mercadería.',
      tag: 'SEGURIDAD DE EQUIPO',
      accent: 'border-l-4 border-l-purple-500 bg-purple-50/5'
    },
    {
      icon: Receipt,
      title: 'Digitalización Completa de Remitos',
      desc: 'Centralizá todas tus facturas, tickets y notas de entrega en una sola bandeja de entrada en la nube. Olvidate de los cajones llenos de papeles con grasa o humedad. Exportá tus costos a Excel de forma directa para tu contador con un solo click.',
      tag: 'ADMINISTRACIÓN',
      accent: 'border-l-4 border-l-teal-500 bg-teal-50/5'
    },
    {
      icon: BarChart3,
      title: 'Simplicidad Total: Diseñado para Celular',
      desc: 'No necesitás instalar software complejo, ni capacitar a tu equipo durante semanas. Suppgo se abre desde cualquier teléfono inteligente, tablet o computadora, con una interfaz intuitiva pensada para el ritmo frenético de la gastronomía.',
      tag: 'USABILIDAD',
      accent: 'border-l-4 border-l-pink-500 bg-pink-50/5'
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-white border-b border-gray-100 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold text-brand-green bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider">
            ¿Por qué comprar Suppgo?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 mt-4 leading-tight">
            Diseñado para erradicar los dolores de tu cocina
          </h2>
          <p className="text-gray-500 mt-4 leading-relaxed font-semibold">
            Abastecer tu restaurante no debería ser una tarea caótica de madrugada. Te damos el control matemático de tus costos.
          </p>
        </div>

        {/* Bento Grid layout of features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div 
                key={idx} 
                className={`p-6 border border-gray-100/90 rounded-2xl md:rounded-3xl hover:border-gray-200 hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between ${b.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[9px] font-extrabold tracking-wider text-brand-green bg-green-50 px-2 py-0.5 rounded-sm">
                      {b.tag}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-800">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <h3 className="font-display font-extrabold text-gray-900 text-lg leading-tight">
                    {b.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                    {b.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-50 flex items-center gap-1.5 text-xs font-bold text-gray-400 group-hover:text-brand-green">
                  <span>Operación Optimizada ✔</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mini stats/reassurance grid */}
        <div className="mt-16 bg-gray-50/50 border border-gray-100 p-6 rounded-3xl grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <span className="block font-display font-black text-3xl md:text-4xl text-brand-green">90%</span>
            <span className="block text-xs text-gray-500 font-bold uppercase tracking-wider mt-1.5">Reducción de Tiempo de Compra</span>
          </div>
          <div className="border-y sm:border-y-0 sm:border-x border-gray-200/60 py-4 sm:py-0">
            <span className="block font-display font-black text-3xl md:text-4xl text-brand-orange">18%</span>
            <span className="block text-xs text-gray-500 font-bold uppercase tracking-wider mt-1.5">Ahorro Promedio en Facturas</span>
          </div>
          <div>
            <span className="block font-display font-black text-3xl md:text-4xl text-emerald-700">0%</span>
            <span className="block text-xs text-gray-500 font-bold uppercase tracking-wider mt-1.5">Errores o Cortes de Menú</span>
          </div>
        </div>

      </div>
    </section>
  );
}
