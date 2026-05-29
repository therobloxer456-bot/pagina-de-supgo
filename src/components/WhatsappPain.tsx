import { MessageSquare, PhoneOff, AlertCircle, Sparkles, Check, TrendingUp, Search, Clock } from 'lucide-react';

export default function WhatsappPain() {
  return (
    <section id="por-que-suppgo" className="py-20 bg-white border-y border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-extrabold text-brand-green tracking-wider uppercase bg-green-50 px-3 py-1 rounded-full">
            Adiós al Desorden Diario
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mt-4 leading-tight">
            Menos WhatsApp. <br />
            <span className="text-brand-green">Más control gastronómico.</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 font-medium">
            ¿Sabías que el 65% de los errores de compra en restaurantes ocurren por chats cruzados en WhatsApp a altas horas de la noche? Suppgo centraliza todo sin cambiar tu forma de trabajar.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Old Way (WhatsApp Chaos) */}
          <div className="bg-rose-50/40 border border-rose-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-4 right-4 bg-rose-50 px-3 py-1 rounded-full text-[10px] font-bold text-rose-600 border border-rose-100">
              EL SISTEMA TRADICIONAL
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                  <PhoneOff className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-gray-800 text-lg">Caos de Mensajes & WhatsApp</h3>
                  <p className="text-xs text-rose-700 font-medium">Dolores de cabeza garantizados todos los días</p>
                </div>
              </div>

              {/* Chat Simulation Blocks */}
              <div className="space-y-3.5 mb-8">
                {/* Voice Note chat */}
                <div className="bg-white border border-gray-100 rounded-2xl p-3.5 shadow-xs max-w-[85%]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] font-bold text-rose-500">Proveedor Afluentes</span>
                    <span className="text-[8px] text-gray-400">01:45 AM</span>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl">
                    <button className="w-5 h-5 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center text-[8px]">▶</button>
                    <div className="h-1 flex-1 bg-gray-200 rounded-full overflow-hidden flex items-center">
                      <div className="w-1/3 h-full bg-rose-400"></div>
                    </div>
                    <span className="text-[9px] text-gray-500 font-mono">01:52</span>
                  </div>
                  <p className="text-[10px] text-gray-400 italic mt-1.5">"Te dictaba el pedido de verdura para mañana... fijate si tenés..."</p>
                </div>

                {/* Question Chat */}
                <div className="bg-white border border-gray-100 rounded-2xl p-3.5 shadow-xs max-w-[85%] ml-auto text-right">
                  <div className="flex items-center justify-end gap-2 mb-1">
                    <span className="text-[8px] text-gray-400">02:10 AM</span>
                    <span className="text-[10px] font-bold text-gray-600">Comprador</span>
                  </div>
                  <p className="text-xs text-gray-700">"Che, ¿a cuánto me dejaste el cajón de morro hoy? Porque vi el remito y subió..."</p>
                </div>

                {/* Cancel Chat */}
                <div className="bg-white border border-gray-100 rounded-2xl p-3.5 shadow-xs max-w-[85%] border-l-4 border-l-amber-500">
                  <div className="flex items-center gap-2 mb-1 bg-amber-50 px-2 py-0.5 rounded text-[9px] text-amber-700 font-bold self-start w-fit">
                    <AlertCircle className="w-3 h-3" /> Sin Stock
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-1 mt-1">
                    <span className="text-[10px] font-bold text-gray-600">Distribuidor Gallot</span>
                    <span className="text-[8px] text-gray-400">11:30 AM (Día de entrega)</span>
                  </div>
                  <p className="text-xs text-gray-700">"Hola crack, disculpa, no me quedó aceite de 10 litros. Te mandé de 2 litros pero sale más caro, ¿está bien?"</p>
                </div>
              </div>
            </div>

            {/* List of cons */}
            <div className="border-t border-rose-100/60 pt-6 mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 font-medium">
              <div className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5">✖</span>
                <span><strong>Horas perdidas:</strong> Transcribir audios de WhatsApp y conciliar remitos escritos a mano.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5">✖</span>
                <span><strong>Errores de stock:</strong> Olvidos fatales que te dejan sin platos estrella en pleno fin de semana.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5">✖</span>
                <span><strong>Precios oscuros:</strong> Nunca sabés si estás pagando de más frente a otros proveedores del mercado.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-rose-500 mt-0.5">✖</span>
                <span><strong>Falta de trazabilidad:</strong> Cero historial de precios para analizar márgenes gastronómicos.</span>
              </div>
            </div>
          </div>


          {/* Card 2: The Suppgo Way (Control & Optimization) */}
          <div className="bg-emerald-50/40 border border-emerald-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="absolute top-4 right-4 bg-emerald-100 px-3 py-1 rounded-full text-[10px] font-bold text-emerald-700 border border-emerald-200">
              CON SUPPGO
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-brand-green">
                  <Sparkles className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-gray-800 text-lg">Centralización & Compra Inteligente</h3>
                  <p className="text-xs text-brand-green font-semibold">Trazabilidad total, ahorro de dinero y previsión</p>
                </div>
              </div>

              {/* Suppgo Interface Simulation Blocks */}
              <div className="space-y-3.5 mb-8">
                {/* Visual order log */}
                <div className="bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-green" /> Orden Detallada #1042
                    </span>
                    <span className="bg-green-100 text-brand-green px-2 py-0.5 rounded-full text-[9px] font-bold">
                      Recibido & Confirmado
                    </span>
                  </div>

                  <div className="space-y-1.5 border-t border-gray-100 pt-2 text-xs">
                    <div className="flex justify-between text-gray-600">
                      <span>Tomate Perita (6 cajones)</span>
                      <span className="font-medium text-gray-800">$25,200</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Aceite Girasol 10L (2 bidones)</span>
                      <span className="font-medium text-gray-800">$37,000</span>
                    </div>
                    <div className="flex justify-between text-gray-600 border-t border-dashed border-gray-100 pt-1.5 font-bold text-brand-green">
                      <span>Total Neto (Ahorro de $12,400)</span>
                      <span>$62,200</span>
                    </div>
                  </div>
                </div>

                {/* Instant Supplier Response inside Suppgo */}
                <div className="bg-white border border-emerald-100 rounded-2xl p-3 shadow-sm flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-green animate-ping"></div>
                    <div>
                      <span className="block text-[10px] text-gray-400 font-semibold leading-none">Notificación Integrada</span>
                      <span className="text-xs font-bold text-gray-850">Suppgo Bot: Todos los pedidos distribuidos</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-brand-green bg-green-50 px-2 py-0.5 rounded-full font-bold">
                    WhatsApp Integrado
                  </span>
                </div>

                {/* Supplier side feedback preview */}
                <div className="bg-emerald-950 text-white rounded-2xl p-3 flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">📱</span>
                    <div>
                      <span className="block text-[8px] text-green-300 font-mono">ENLACE PROVEEDOR</span>
                      <span className="block text-xs font-bold -mt-0.5">"Gallot S.A. confirmó entrega Viernes 8 AM"</span>
                    </div>
                  </div>
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-[10px]">
                    ✓
                  </div>
                </div>
              </div>
            </div>

            {/* List of pros */}
            <div className="border-t border-emerald-100/60 pt-6 mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600 font-medium">
              <div className="flex items-start gap-2">
                <span className="text-brand-green mt-0.5">✓</span>
                <span><strong>Consolidado Express:</strong> Unificas pedidos para tus proveedores favoritos con un solo click.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-green mt-0.5">✓</span>
                <span><strong>Detección de Faltantes:</strong> El sistema sabe qué te falta antes de que tu cocinero lo note.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-green mt-0.5">✓</span>
                <span><strong>Precios Claros:</strong> Panel de cotizaciones transparente para auditar la inflación de proveedores.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-brand-green mt-0.5">✓</span>
                <span><strong>Menos Olvidos:</strong> Un flujo estructurado y libre de llamadas o mensajes perdidos.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
