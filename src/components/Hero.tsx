import { Play, TrendingUp, Sparkles, CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'Afluentes' | 'Gallot' | 'Limpieza'>('Afluentes');
  const [pedidoEnviado, setPedidoEnviado] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const mockItems = {
    Afluentes: [
      { name: 'Cajón Tomate Perita', qty: 3, unit: 'cajones', price: '$4,200/u' },
      { name: 'Papa Negra Lavada', qty: 5, unit: 'bolsas', price: '$1,900/u' },
    ],
    Gallot: [
      { name: 'Aceite de Girasol 10L', qty: 2, unit: 'bidones', price: '$18,500/u' },
      { name: 'Harina 0000 Chacabuco', qty: 10, unit: 'paquetes', price: '$650/u' },
    ],
    Limpieza: [
      { name: 'Detergente Profesional 5L', qty: 2, unit: 'bidones', price: '$4,800/u' },
      { name: 'Lavandina Concentrada 5L', qty: 3, unit: 'bidones', price: '$2,100/u' },
    ],
  };

  const enviarPedido = () => {
    setPedidoEnviado(true);
    setTimeout(() => {
      setPedidoEnviado(false);
    }, 4000);
  };

  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-green-50/40 via-white to-white">
      {/* Background blobs for premium decoration */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-green-100/30 rounded-full blur-[140px] translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute top-1/2 left-0 -z-10 w-[500px] h-[500px] bg-orange-100/20 rounded-full blur-[120px] -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 self-center lg:self-start bg-green-50 border border-green-100 px-3.5 py-1.5 rounded-full shadow-sm text-xs font-semibold text-brand-green">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Abastecimiento Inteligente Gastronómico</span>
          </div>

          {/* Main Hero Header */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
            Comprá mejor. <br />
            <span className="bg-gradient-to-r from-brand-orange to-amber-500 bg-clip-text text-transparent">
              Ganá más.
            </span>
          </h1>

          {/* Business Pitch */}
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
            Conectá tu negocio gastronómico con todos tus proveedores desde un solo lugar. 
            Digitalizá tus pedidos, automatizá tu stock mínimo y eliminá los dolores de cabeza de las compras diarias.
          </p>

          {/* Badges/Value Prop Lists */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-2 text-left">
            <div className="bg-white/80 border border-gray-100 p-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-all hover:border-green-200">
              <span className="text-lg">⏱️</span>
              <span className="text-xs font-semibold text-gray-700">Ahorrá tiempo</span>
            </div>
            <div className="bg-white/80 border border-gray-100 p-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-all hover:border-green-200">
              <span className="text-lg">💰</span>
              <span className="text-xs font-semibold text-gray-700">Mejorá tus costos</span>
            </div>
            <div className="bg-white/80 border border-gray-100 p-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-all hover:border-green-200">
              <span className="text-lg">📈</span>
              <span className="text-xs font-semibold text-gray-700">Tomá decisiones</span>
            </div>
            <div className="bg-white/80 border border-gray-100 p-2.5 rounded-xl flex items-center gap-2 shadow-xs transition-all hover:border-green-200">
              <span className="text-lg">✅</span>
              <span className="text-xs font-semibold text-gray-700">Proveedores confiables</span>
            </div>
          </div>

          {/* Action Call buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start">
            <a
              href="#simulador-stock"
              className="w-full sm:w-auto text-center px-8 py-4 bg-brand-orange text-white font-bold rounded-2xl shadow-lg shadow-orange-500/20 hover:bg-orange-600 hover:shadow-orange-500/35 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              Registrá tu Restaurante
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#como-funciona"
              className="w-full sm:w-auto text-center px-8 py-4 bg-white text-gray-800 border border-gray-200 hover:border-brand-green hover:text-brand-green font-bold rounded-2xl hover:shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current stroke-none" />
              Ver cómo funciona
            </a>
          </div>

          {/* Trusted indicators */}
          <div className="pt-6 flex flex-wrap items-center gap-2 lg:gap-3 justify-center lg:justify-start z-10 text-gray-500 text-xs font-medium">
            <span>Para bares, bodegones, cafeterías y fine dining ·</span>
            <span className="inline-flex items-center gap-1 text-brand-green font-bold bg-green-50 px-2 py-0.5 rounded-sm">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% cloud-ready
            </span>
          </div>
        </div>

        {/* Right column: Interactive Premium Device Mockup */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="relative z-10 w-full max-w-[320px]">
            {/* Ambient decorative glowing ring behind phone mockup */}
            <div className="absolute inset-x-0 -top-6 -bottom-6 bg-gradient-to-tr from-brand-green/10 via-brand-orange/10 to-teal-500/10 rounded-[48px] blur-2xl transform rotate-3"></div>

            {/* Smart Phone Wrapper */}
            <div 
              className="relative bg-neutral-900 rounded-[44px] p-3 shadow-2xl border-4 border-neutral-800 transition-all duration-500 hover:scale-[1.02]"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Phone ear-speaker and status dots */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-5 bg-neutral-950 rounded-2xl flex items-center justify-center gap-1.5 z-20">
                <div className="w-12 h-1 bg-neutral-800 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-neutral-800 rounded-full"></div>
              </div>

              {/* Internal Screen Content */}
              <div className="bg-[#FAFBFD] rounded-[34px] min-h-[520px] pt-10 pb-6 px-4 flex flex-col justify-between overflow-hidden relative">
                
                {/* Header of Suppgo App Mock */}
                <div>
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-7 h-7 rounded-lg bg-green-100 flex items-center justify-center font-display font-black text-brand-green text-xs">
                        S
                      </div>
                      <div>
                        <span className="block text-[11px] text-gray-400 font-medium">Compras Gastronómicas</span>
                        <span className="block text-xs font-bold text-gray-800 -mt-0.5">La Bistró Suppgo</span>
                      </div>
                    </div>
                    <div className="bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-full text-[9px] font-bold text-brand-orange">
                      En Línea
                    </div>
                  </div>

                  {/* App Title inside mock */}
                  <h3 className="text-sm font-extrabold text-gray-800 mb-1 flex items-center justify-between">
                    <span>Lista de Pedidos</span>
                    <span className="text-[10px] font-medium text-gray-400">Total Faltante</span>
                  </h3>

                  {/* Supplier Choice Tabs inside mock */}
                  <div className="grid grid-cols-3 gap-1 mb-4 bg-gray-100/80 p-0.5 rounded-lg text-[10px] font-semibold text-center text-gray-500">
                    {(['Afluentes', 'Gallot', 'Limpieza'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-1.5 rounded-md transition-all ${
                          activeTab === tab
                            ? 'bg-white text-gray-800 shadow-xs font-bold border-b border-gray-100'
                            : 'hover:text-gray-800'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  {/* Active List of Items for the simulated tab */}
                  <div className="space-y-2 mb-3">
                    {mockItems[activeTab].map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-gray-100 p-2.5 rounded-xl shadow-xs flex items-center justify-between transition-all hover:border-green-100"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-md bg-amber-50 flex items-center justify-center text-xs">
                            📦
                          </div>
                          <div>
                            <span className="block text-xs font-bold text-gray-800 leading-tight">
                              {item.name}
                            </span>
                            <span className="block text-[9px] text-gray-400">
                              Sugerido según tu stock mínimo
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] font-extrabold text-brand-green bg-green-50 px-1.5 py-0.5 rounded">
                            {item.qty} {item.unit}
                          </span>
                          <span className="block text-[8px] text-gray-400 mt-0.5">
                            {item.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick supplier details snippet inside mock */}
                  <div className="bg-gray-50 border border-gray-100 p-2 rounded-xl text-[9px] text-gray-500 flex items-center justify-between">
                    <span>Proveedor sugerido: <strong>{activeTab} S.A.</strong></span>
                    <span className="text-brand-green font-bold">Entrega: 24h</span>
                  </div>
                </div>

                {/* Simulated Order Button / Success state */}
                <div className="mt-4">
                  {!pedidoEnviado ? (
                    <button
                      onClick={enviarPedido}
                      className="w-full bg-brand-green text-white font-bold text-xs py-3.5 rounded-xl shadow-md cursor-pointer hover:bg-emerald-600 active:scale-98 transition-all flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      FALTAR PEDIDO CON UN CLICK
                    </button>
                  ) : (
                    <div className="bg-green-500 text-white rounded-xl py-3.5 px-3 flex flex-col items-center justify-center gap-1.5 text-center animate-bounce shadow-lg">
                      <CheckCircle2 className="w-6 h-6 animate-pulse" />
                      <div>
                        <span className="block text-xs font-bold leading-none">¡Pedido Enviado!</span>
                        <span className="text-[9px] text-green-100">Proveedores notificados via Suppgo Mail/API</span>
                      </div>
                    </div>
                  )}
                  <span className="block text-center text-[9px] text-gray-400 mt-2">
                    *Tus costos comparados y pre-negociados
                  </span>
                </div>
              </div>
            </div>

            {/* Little floating detail badges near device */}
            <div className="absolute top-1/3 -left-12 bg-white/95 border border-gray-100 p-3 rounded-2xl shadow-xl flex items-center gap-2.5 animate-float select-none">
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-brand-orange flex items-center justify-center font-bold text-lg">
                📈
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 font-semibold leading-none">Ahorro Promedio</span>
                <span className="block text-xs font-extrabold text-neutral-800 mt-0.5">22% en Proveedores</span>
              </div>
            </div>

            <div className="absolute bottom-8 -right-8 bg-white/95 border border-gray-100 p-2.5 rounded-2xl shadow-xl flex items-center gap-2 animate-float [animation-delay:2s] select-none">
              <span className="text-xl">✅</span>
              <div>
                <span className="block text-[10px] text-gray-400 font-semibold leading-none">Proveedores</span>
                <span className="text-xs font-bold text-neutral-800">100% Auditados</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
