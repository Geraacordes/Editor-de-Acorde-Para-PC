import React, { useState } from 'react';
import { Download, Monitor, Smartphone, X, Check, Laptop } from 'lucide-react';
import { usePWAInstall } from './usePWAInstall';

interface PWAInstallButtonProps {
  isGrafiteEscuro?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ isGrafiteEscuro = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);

  // Se já estiver rodando em modo standalone (PWA instalado e aberto)
  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted') {
        setJustInstalled(true);
        setTimeout(() => setJustInstalled(false), 5000);
      } else if (outcome === 'manual') {
        setShowGuideModal(true);
      }
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg font-bold text-xs tracking-wide shadow-xs transition-all cursor-pointer group ${
          isGrafiteEscuro
            ? 'bg-slate-800 hover:bg-slate-700 text-[#22c55e] border border-slate-700'
            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100'
        }`}
        title="Instalar o Editor de Acordes no Computador ou Celular (PWA Offline)"
      >
        <span className="flex items-center gap-2">
          {justInstalled ? (
            <Check className="w-4 h-4 text-emerald-300" />
          ) : (
            <Laptop className="w-4 h-4 group-hover:scale-110 transition-transform" />
          )}
          <span>{justInstalled ? 'APP INSTALADO COM SUCESSO!' : 'INSTALAR APLICATIVO NO PC'}</span>
        </span>
        <span
          className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${
            isGrafiteEscuro ? 'bg-slate-900 text-[#22c55e]' : 'bg-indigo-800/80 text-white'
          }`}
        >
          <Download className="w-3 h-3" />
          <span>PWA</span>
        </span>
      </button>

      {/* Modal explicativo para dispositivos sem suporte automático a beforeinstallprompt ou iOS */}
      {showGuideModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 animate-in fade-in duration-200"
          onClick={() => setShowGuideModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden space-y-4 p-6 animate-in zoom-in-95 duration-150 text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
                  <Laptop size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">
                    Instalar Aplicativo (PWA)
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Funciona 100% Offline no seu PC e Celular
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowGuideModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Fechar"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-600">
              {isIOS ? (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <Smartphone size={16} className="text-indigo-600" />
                    <span>No iPhone / iPad (Safari):</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-600 pl-1">
                    <li>Toque no botão <strong>Compartilhar</strong> (ícone com quadrado e seta para cima).</li>
                    <li>Role para baixo e selecione <strong>Adicionar à Tela de Início</strong>.</li>
                    <li>Toque em <strong>Adicionar</strong> no canto superior direito.</li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-100 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-indigo-900">
                      <Monitor size={16} className="text-indigo-600" />
                      <span>No Computador (Chrome, Edge, Brave, Opera):</span>
                    </div>
                    <p className="text-slate-700">
                      Clique no ícone de <strong>Instalar</strong> que aparece na barra de endereços do navegador (canto direito, próximo à estrela de favoritos) ou abra o menu do navegador (<strong>⋮</strong>) e clique em <strong>Instalar Editor de Acordes</strong>.
                    </p>
                  </div>

                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-emerald-900">
                      <Check size={16} className="text-emerald-600" />
                      <span>Vantagens do PWA:</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-emerald-800 pl-1 text-[11px]">
                      <li>Acesso instantâneo com ícone na sua área de trabalho.</li>
                      <li>Funciona completamente <strong>offline</strong> sem conexão à internet.</li>
                      <li>Interface limpa em tela cheia, como um programa nativo de PC.</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
