import React, { useState } from 'react';

type ColorBlindnessType = 'default' | 'protanopia' | 'deuteranopia' | 'tritanopia';

// Mapeamento das lixeiras (6 Cores Padrão CONAMA + Orgânico e Rejeito)
const BINS = [
  // 1. PLÁSTICO (VERMELHO - Padrão CONAMA)
  { type: 'PLÁSTICO', color: 'Vermelho', hex: '#FF0000', icon: 'fas fa-recycle', bgColorClass: 'bg-red-600', explanation: 'Garrafas, embalagens, potes e sacolas.' },
  
  // 2. PAPEL (AZUL - Padrão CONAMA)
  { type: 'PAPEL', color: 'Azul', hex: '#0000FF', icon: 'fas fa-box', bgColorClass: 'bg-blue-600', explanation: 'Jornais, revistas, papéis e caixas de papelão.' },
  
  // 3. VIDRO (VERDE - Padrão CONAMA)
  { type: 'VIDRO', color: 'Verde', hex: '#008000', icon: 'fas fa-wine-bottle', bgColorClass: 'bg-green-600', explanation: 'Garrafas, potes de alimentos e frascos.' },
  
  // 4. METAL (AMARELO - Padrão CONAMA)
  { type: 'METAL', color: 'Amarelo', hex: '#FFFF00', icon: 'fas fa-truck-ramp-box', bgColorClass: 'bg-yellow-500', explanation: 'Latas de alumínio, aço e ferragens.' },
  
  // 5. ORGÂNICO (MARROM)
  { type: 'ORGÂNICO', color: 'Marrom', hex: '#8B4513', icon: 'fas fa-seedling', bgColorClass: 'bg-amber-800', explanation: 'Restos de comida, cascas de frutas e lixo de jardim.' },
  
  // 6. REJEITOS (CINZA)
  { type: 'REJEITOS', color: 'Cinza', hex: '#808080', icon: 'fas fa-times-circle', bgColorClass: 'bg-gray-500', explanation: 'Lixo não-reciclável (ex: papel higiênico, adesivos).' },
];

const FILTER_CLASSES: { [key in ColorBlindnessType]: string } = {
  default: '',
  protanopia: 'filter-protanopia', 
  deuteranopia: 'filter-deuteranopia',
  tritanopia: 'filter-tritanopia',
};

const RecyclingGuideAccessible: React.FC = () => {
  const [viewType, setViewType] = useState<ColorBlindnessType>('default');

  return (
    // Aplicando fundo escuro para o design mais atraente
    <section id="daltonismo-acessibilidade" className="py-20 bg-gray-900 dark:bg-gray-900">
      <div className="container mx-auto px-6 text-center">
        
        {/* Título e Subtítulo */}
        <h2 className="text-3xl md:text-4xl font-extrabold mb-2 text-white">Visualização Acessível de Descarte</h2>
        <p className="text-gray-400 mb-8 max-w-3xl mx-auto">Use os filtros para simular diferentes tipos de daltonismo. A **Identificação Primária (Ícone e Texto)** não muda, garantindo a usabilidade para todos.</p>

        {/* Botões Interativos (Estilo mais limpo) */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 p-4 bg-gray-800 rounded-xl shadow-inner">
          {/* Botão Padrão (Estilo Verde) */}
          <button
            onClick={() => setViewType('default')}
            className={`px-5 py-2 text-sm rounded-full font-bold transition-all duration-300 ${viewType === 'default' ? 'bg-brand-green text-white shadow-lg shadow-brand-green/30' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            Visualização Padrão
          </button>
          {/* Botões de Filtro */}
          <button
            onClick={() => setViewType('protanopia')}
            className={`px-5 py-2 text-sm rounded-full font-bold transition-all duration-300 ${viewType === 'protanopia' ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            Protanopia (V-V Grave)
          </button>
          <button
            onClick={() => setViewType('deuteranopia')}
            className={`px-5 py-2 text-sm rounded-full font-bold transition-all duration-300 ${viewType === 'deuteranopia' ? 'bg-yellow-500 text-gray-900 shadow-lg shadow-yellow-500/30' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            Deuteranopia (V-V Comum)
          </button>
          <button
            onClick={() => setViewType('tritanopia')}
            className={`px-5 py-2 text-sm rounded-full font-bold transition-all duration-300 ${viewType === 'tritanopia' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            Tritanopia (A-A)
          </button>
        </div>

        {/* Cartões das Lixeiras - AJUSTE AQUI PARA 3x3 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {BINS.map((bin) => (
            <div
              key={bin.type}
              // Aplicamos o filtro aqui
              className={`flex flex-col items-center p-6 pt-10 rounded-2xl shadow-2xl bg-gray-800 border border-gray-700 transform hover:scale-[1.02] transition-all duration-300 ${FILTER_CLASSES[viewType]}`}
            >
              
              {/* O ÍCONE DA LIXEIRA - Grande e no Topo, com efeito flutuante */}
              <div 
                  className={`w-28 h-28 rounded-full flex items-center justify-center text-white text-5xl mb-6 shadow-xl ${bin.bgColorClass}`}
                  style={{ transform: 'translateY(-30px)' }} // Move ligeiramente para cima
                  title={`Lixeira de ${bin.type}`}
              >
                  <i className={bin.icon}></i>
              </div>
              
              {/* Informações Textuais */}
              <div className="mt-[-20px] pb-2">
                <h3 className="text-2xl font-extrabold text-brand-green mb-1">{bin.type}</h3>
                
                {/* Cor Padrão (Fica cinza na simulação para mostrar que a cor é ambígua) */}
                <p className="text-xs text-gray-400 font-mono mb-3">
                  Cor Padrão: <span className={`font-semibold ${viewType === 'default' ? 'text-white' : 'text-gray-500'}`}>{bin.color}</span> ({bin.hex})
                </p>
                
                <p className="text-sm text-gray-400 text-center">{bin.explanation}</p>
              </div>

              {/* Tag de Acessibilidade */}
              <p className="mt-5 text-xs font-semibold text-brand-green flex items-center gap-1 border-t border-gray-700 pt-3 w-full justify-center">
                  <i className="fas fa-eye text-brand-green"></i> 
                  Identificação: **Símbolo & Rótulo**
              </p>

            </div>
          ))}
        </div>

        <p className="mt-12 text-gray-500 text-sm">
            <i className="fas fa-info-circle mr-2 text-brand-green"></i> 
            A simulação afeta a percepção das cores de fundo das lixeiras, mas o ícone e o rótulo de texto são a garantia de descarte correto.
        </p>
      </div>
    </section>
  );
};

export default RecyclingGuideAccessible;