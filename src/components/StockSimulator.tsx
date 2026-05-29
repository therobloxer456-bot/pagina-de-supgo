import { useState, useEffect } from 'react';
import { Plus, Minus, AlertTriangle, Check, RefreshCw, Landmark, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { Ingredient, ComparisonItem } from '../types';

export default function StockSimulator() {
  // Preset list of raw materials
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    {
      id: 'tomato',
      name: 'Tomate Perita (cajón)',
      unit: 'cajones',
      stockActual: 4,
      stockMinimo: 10,
      category: 'verdura',
      preferredSupplier: 'Afluentes S.A.',
    },
    {
      id: 'potato',
      name: 'Papa Negra Lavada (bolsa)',
      unit: 'bolsas',
      stockActual: 12,
      stockMinimo: 8,
      category: 'verdura',
      preferredSupplier: 'Gallot Hermanos',
    },
    {
      id: 'oil',
      name: 'Aceite de Girasol (bidón 10L)',
      unit: 'bidones',
      stockActual: 2,
      stockMinimo: 6,
      category: 'almacen',
      preferredSupplier: 'Mayorista Central',
    },
    {
      id: 'detergent',
      name: 'Detergente Profesional (5L)',
      unit: 'bidones',
      stockActual: 1,
      stockMinimo: 4,
      category: 'limpieza',
      preferredSupplier: 'Distribuidora Litoral',
    }
  ]);

  // Market competitive rates for simulation
  const marketRates: Record<string, { preferred: number; average: number; expensive: number }> = {
    tomato: { preferred: 4200, average: 4900, expensive: 5400 },
    potato: { preferred: 1900, average: 2350, expensive: 2700 },
    oil: { preferred: 18500, average: 21500, expensive: 24200 },
    detergent: { preferred: 4800, average: 5600, expensive: 6300 },
  };

  const [simulatedOrderCreated, setSimulatedOrderCreated] = useState(false);

  // Update specific stock values
  const handleStockChange = (id: string, factor: number) => {
    setIngredients(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stockActual + factor);
          return { ...item, stockActual: newStock };
        }
        return item;
      })
    );
  };

  // Update minimum stock rules
  const handleMinChange = (id: string, factor: number) => {
    setIngredients(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newMin = Math.max(0, item.stockMinimo + factor);
          return { ...item, stockMinimo: newMin };
        }
        return item;
      })
    );
  };

  // Calculations for order replenishment and financial benefits
  const orderItems = ingredients
    .map(item => {
      const needed = Math.max(0, item.stockMinimo - item.stockActual);
      const rates = marketRates[item.id];
      const preferredCost = needed * rates.preferred;
      const averageCost = needed * rates.average;
      const expensiveCost = needed * rates.expensive;
      const savingsVsExpensive = expensiveCost - preferredCost;
      const savingsVsAverage = averageCost - preferredCost;

      return {
        ...item,
        needed,
        preferredCost,
        averageCost,
        expensiveCost,
        savingsVsExpensive,
        savingsVsAverage,
      };
    })
    .filter(item => item.needed > 0);

  const totalPreferredCost = orderItems.reduce((acc, item) => acc + item.preferredCost, 0);
  const totalSavingsVsAverage = orderItems.reduce((acc, item) => acc + item.savingsVsAverage, 0);
  const totalSavingsVsExpensive = orderItems.reduce((acc, item) => acc + item.savingsVsExpensive, 0);
  const isHealthy = orderItems.length === 0;

  return (
    <section id="simulador-stock" className="py-20 bg-[#FAFBFD] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-extrabold text-brand-orange bg-orange-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Herramientas Interactivas
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 mt-3 tracking-tight">
            Simulador de Abastecimiento & Ahorros
          </h2>
          <p className="text-gray-600 mt-4 leading-relaxed font-medium">
            Probá el funcionamiento del <strong>Módulo de Stock Mínimo</strong>. 
            Modificá las existencias actuales de cada ingrediente y observá cómo Suppgo calcula los faltantes al instante y te ayuda a ahorrar dinero comparando con tarifas promedio.
          </p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Inventory Controllers / Stock Tracker (Cards format) */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-md">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <div>
                <h3 className="font-display font-extrabold text-gray-800 text-lg">Control de Inventario Teórico</h3>
                <p className="text-xs text-gray-400">Modificá los valores para simular el día a día</p>
              </div>
              <button 
                onClick={() => {
                  setIngredients([
                    { id: 'tomato', name: 'Tomate Perita (cajón)', unit: 'cajones', stockActual: 4, stockMinimo: 10, category: 'verdura', preferredSupplier: 'Afluentes S.A.' },
                    { id: 'potato', name: 'Papa Negra Lavada (bolsa)', unit: 'bolsas', stockActual: 12, stockMinimo: 8, category: 'verdura', preferredSupplier: 'Gallot Hermanos' },
                    { id: 'oil', name: 'Aceite de Girasol (bidón 10L)', unit: 'bidones', stockActual: 2, stockMinimo: 6, category: 'almacen', preferredSupplier: 'Mayorista Central' },
                    { id: 'detergent', name: 'Detergente Profesional (5L)', unit: 'bidones', stockActual: 1, stockMinimo: 4, category: 'limpieza', preferredSupplier: 'Distribuidora Litoral' }
                  ]);
                }}
                className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-brand-green px-3 py-1.5 bg-gray-50 hover:bg-green-50 rounded-lg border border-gray-100 hover:border-green-100 transition-all"
                title="Reiniciar simulador"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            </div>

            {/* List of controllable elements */}
            <div className="space-y-6">
              {ingredients.map((item) => {
                const diff = item.stockMinimo - item.stockActual;
                const isUnderStock = diff > 0;
                
                return (
                  <div 
                    key={item.id} 
                    className={`p-4 rounded-2xl border transition-all ${
                      isUnderStock 
                        ? 'bg-rose-50/10 border-rose-100 hover:border-rose-200' 
                        : 'bg-emerald-50/10 border-emerald-100 hover:border-emerald-200'
                    }`}
                  >
                    {/* Item title and badge */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                      <div>
                        <span className="block font-bold text-gray-800 text-sm md:text-base">{item.name}</span>
                        <span className="text-[11px] text-gray-400 font-medium">Proveedor pre-estatblecido: <strong>{item.preferredSupplier}</strong></span>
                      </div>
                      
                      {/* Live status Pill */}
                      {isUnderStock ? (
                        <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-xs font-bold border border-rose-100 w-fit">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Faltan {diff} {item.unit}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100 w-fit">
                          <Check className="w-3.5 h-3.5" />
                          Stock Óptimo (OK)
                        </span>
                      )}
                    </div>

                    {/* Controls row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-100/50">
                      {/* Current Stock controls */}
                      <div className="flex items-center justify-between bg-white border border-gray-100 p-2 rounded-xl">
                        <span className="text-xs font-semibold text-gray-600 pl-2">Stock Actual:</span>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleStockChange(item.id, -1)}
                            className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-rose-500 font-bold border border-gray-100 active:scale-95 transition-all"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-sm font-bold text-gray-900 w-8 text-center">{item.stockActual}</span>
                          <button 
                            onClick={() => handleStockChange(item.id, 1)}
                            className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-brand-green font-bold border border-gray-100 active:scale-95 transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Minimum Stock setting controls */}
                      <div className="flex items-center justify-between bg-white border border-gray-100 p-2 rounded-xl">
                        <span className="text-xs font-semibold text-gray-600 pl-2">Stock Mínimo (Mín.):</span>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleMinChange(item.id, -1)}
                            className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-rose-500 font-bold border border-gray-100 active:scale-95 transition-all"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-sm font-bold text-gray-900 w-8 text-center">{item.stockMinimo}</span>
                          <button 
                            onClick={() => handleMinChange(item.id, 1)}
                            className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-700 hover:bg-gray-100 hover:text-brand-green font-bold border border-gray-100 active:scale-95 transition-all"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right panel: Buying Order & Direct Supplier Savings Calculation */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* The generated Purchase Order preview */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden flex flex-col justify-between min-h-[420px]">
              {/* Highlight background lines */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-full blur-xl translate-x-1/3 -translate-y-1/3"></div>

              <div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                  <div>
                    <span className="block text-[10px] text-gray-400 font-extrabold uppercase leading-none">Generación Automática</span>
                    <h3 className="font-display font-extrabold text-neutral-850 text-base mt-1">Orden de Compra Inteligente</h3>
                  </div>
                  <div className="bg-green-50 border border-green-100 text-brand-green px-2.5 py-1 rounded-md text-xs font-bold">
                    Suppgo Engine
                  </div>
                </div>

                {isHealthy ? (
                  /* State when all stocks are completely healthy */
                  <div className="py-12 text-center flex flex-col items-center justify-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 text-3xl animate-pulse">
                      🎉
                    </div>
                    <div>
                      <span className="block font-bold text-gray-800 text-base">¡Stock perfectamente balanceado!</span>
                      <p className="text-xs text-gray-500 max-w-xs mt-1.5 leading-relaxed">
                        No hay remanentes caídos por debajo de tu límite de stock mínimo. El restaurante cuenta con suministros suficientes.
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Active orders details */
                  <div>
                    <div className="space-y-3.5 max-h-[220px] overflow-y-auto mb-4 pr-1">
                      {orderItems.map((item) => {
                        return (
                          <div key={item.id} className="flex items-center justify-between bg-gray-50/50 p-2.5 rounded-xl border border-gray-100">
                            <div>
                              <span className="block text-xs font-bold text-gray-850">{item.name}</span>
                              <span className="block text-[10px] text-gray-400 font-medium">Faltante: {item.needed} {item.unit} x ${marketRates[item.id].preferred.toLocaleString('es-AR')}/u</span>
                            </div>
                            <div className="text-right">
                              <span className="block text-xs font-black text-gray-900">${item.preferredCost.toLocaleString('es-AR')}</span>
                              <span className="block text-[9px] text-brand-green font-bold leading-none mt-0.5" title="Ahorro frente a la opción más costosa del abasto">
                                Ahorro: +${item.savingsVsExpensive.toLocaleString('es-AR')}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Financial Summary breakdown */}
                    <div className="border-t border-dashed border-gray-200 pt-4 space-y-2">
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>Costo de Compra Suppgo:</span>
                        <span className="font-bold text-gray-800">${totalPreferredCost.toLocaleString('es-AR')}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs text-brand-green bg-green-50/50 p-2 rounded-xl border border-green-100/40">
                        <span className="font-semibold flex items-center gap-1">
                          <Landmark className="w-3.5 h-3.5" /> Ahorro Estimado Promedio:
                        </span>
                        <span className="font-extrabold">${totalSavingsVsAverage.toLocaleString('es-AR')}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs text-amber-700 bg-amber-50/50 p-2 rounded-xl border border-amber-100/40">
                        <span className="font-semibold">Ahorro Máximo vs Revendedores:</span>
                        <span className="font-extrabold">${totalSavingsVsExpensive.toLocaleString('es-AR')}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 mt-4">
                {!isHealthy ? (
                  <button
                    onClick={() => {
                      setSimulatedOrderCreated(true);
                      setTimeout(() => setSimulatedOrderCreated(false), 5000);
                    }}
                    className="w-full bg-brand-green text-white font-bold text-xs py-3.5 rounded-xl shadow-md cursor-pointer hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
                  >
                    <span>EXPORTAR PRECIADOS REQUISITOS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full bg-gray-100 text-gray-400 font-semibold text-xs py-3.5 rounded-xl cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <span>STOCK OK · SIN PEDIDOS</span>
                  </button>
                )}
                <span className="block text-center text-[9.5px] text-gray-400 mt-2.5">
                  Con Suppgo comprás un <strong>12% a 25% más barato</strong> seleccionando proveedores pre-estudiados.
                </span>
              </div>
            </div>

            {/* Simulated success popup alert */}
            {simulatedOrderCreated && (
              <div className="bg-emerald-950 text-white p-5 rounded-2xl border border-emerald-800 shadow-xl animate-fade-in">
                <div className="flex items-start gap-3">
                  <div className="bg-brand-green text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">¡Simulación de Orden Exitosa!</h4>
                    <p className="text-[10.5px] text-green-200 mt-1 leading-normal">
                      En tu cuenta real de <strong>Suppgo</strong>, esta orden consolidada se distribuye por e-mail/WhatsApp API a cada proveedor, se almacena en tus reportes históricos y se sincroniza con tu módulo de finanzas automáticamente.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Direct Value quote */}
            <div className="bg-[#ED8936]/10 border border-[#ED8936]/20 p-4 rounded-2xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-orange mt-0.5 shrink-0" />
              <div>
                <span className="block text-xs font-bold text-[#b75607] uppercase">¿Cómo se ahorra dinero?</span>
                <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                  Suppgo te permite importar catálogos de competencia, configurar de forma estricta las mermas mediante alertas de stock y registrar cada cambio de valor. Compras exactamente la cantidad requerida en el proveedor más óptimo.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
