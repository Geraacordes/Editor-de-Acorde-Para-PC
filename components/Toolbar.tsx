
import React, { useRef, useState } from 'react';
import { 
  Download, 
  Trash2, 
  Eraser,
  Palette, 
  Layers, 
  Maximize, 
  Plus,
  ArrowLeftRight,
  ArrowUpDown,
  ZoomIn,
  ZoomOut,
  ArrowUpToLine,
  ArrowDownToLine,
  MoveVertical,
  PaintBucket,
  PenTool,
  CaseSensitive,
  Bold,
  Italic,
  Type,
  Hash,
  Disc,
  ALargeSmall,
  Tag,
  Baseline,
  Guitar,
  Star,
  Library,
  FileJson,
  FolderUp,
  Minus,
  Undo2,
  SpellCheck,
  ChevronDown,
  CircleDot,
  Scaling,
  Layout,
  Grid,
  History,
  Save,
  RotateCcw,
  RotateCw,
  Music,
  Crop,
  Check,
  Sliders,
  SlidersHorizontal,
  Monitor,
  FileCode
} from 'lucide-react';
import { 
  ChordState, 
  COLOR_PALETTE, 
  FONT_OPTIONS, 
  UITheme, 
  DEFAULT_UI_THEME, 
  UI_THEME_PRESETS, 
  isColorDark 
} from '../types';
import { SYSTEM_PROJECTS } from '../systemProjects';
import HoneycombColorPicker from './HoneycombColorPicker';

export type ExportSize = 'original' | 'medio' | 'pequeno';

interface ToolbarProps {
  chord: ChordState;
  onUpdate: (updates: Partial<ChordState>) => void;
  onExport: (format: 'png' | 'jpg' | 'svg') => void;
  onReset: () => void;
  onClearEdits: () => void;
  onUndo: () => void;
  canUndo: boolean;
  onSaveAsDefault: () => void;
  onExportProject: () => void;
  onImportProject: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRestoreAutoSave: () => void;
  saveWithoutBorders: boolean;
  onToggleSaveWithoutBorders: () => void;
  uiTheme?: UITheme;
  onUpdateUITheme?: (theme: UITheme) => void;
  exportSize?: ExportSize;
  onSelectExportSize?: (size: ExportSize) => void;
}

const DEFAULT_CAPO = { active: false, fret: 0, color: '#000000', thickness: 16, showName: false, capoName: '', capoNameColor: '#FFFFFF', capoNameFontSize: 10 };

const Toolbar: React.FC<ToolbarProps> = ({ 
  chord, 
  onUpdate, 
  onExport, 
  onReset,
  onClearEdits,
  onUndo,
  canUndo,
  onSaveAsDefault,
  onExportProject,
  onImportProject,
  onRestoreAutoSave,
  saveWithoutBorders,
  onToggleSaveWithoutBorders,
  uiTheme = DEFAULT_UI_THEME,
  onUpdateUITheme = (_theme: UITheme) => {},
  exportSize = 'original',
  onSelectExportSize = (_size: ExportSize) => {}
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [activePicker, setActivePicker] = useState<'main' | 'name' | 'barre' | 'capo' | 'capoName' | 'arrow' | 'editing' | 'bg' | 'marker' | 'stringColor' | 'tabNumberColor' | 'individualDot' | 'uiPrimary' | 'uiSidebar' | 'uiWorkspace' | 'uiIconTitle' | 'nut' | null>(null);
  const [showDotColorPalette, setShowDotColorPalette] = useState(false);
  const [showUIColors, setShowUIColors] = useState(false);
  const [showNutColorPalette, setShowNutColorPalette] = useState(false);
  const [showBarreColorPalette, setShowBarreColorPalette] = useState(false);
  const [showArrowColorPalette, setShowArrowColorPalette] = useState(false);
  const [showCapoColorPalette, setShowCapoColorPalette] = useState(false);
  const [showCapoNameColorPalette, setShowCapoNameColorPalette] = useState(false);

  const isDark = uiTheme.sidebarTheme === 'dark';
  const isGrafiteEscuro = 
    uiTheme.presetName?.toLowerCase().includes('grafite') || 
    uiTheme.presetName?.toLowerCase().includes('escuro') ||
    uiTheme.presetName === 'dark' ||
    (isDark && (uiTheme.sidebarBg === '#0f172a' || !uiTheme.iconTitleColor || uiTheme.iconTitleColor === '#22c55e'));
  const sectionTitleColor = uiTheme.iconTitleColor || (isGrafiteEscuro ? '#22c55e' : (isDark ? '#22c55e' : undefined));
  const sectionLabelStyle: React.CSSProperties = sectionTitleColor ? { color: sectionTitleColor } : {};
  const sectionIconStyle: React.CSSProperties = sectionTitleColor ? { color: sectionTitleColor, stroke: sectionTitleColor } : {};

  const handleNutColorChange = (color: string) => {
    const currentCustom = chord.customColors || [];
    const updates: Partial<ChordState> = { nutColor: color };
    if (!COLOR_PALETTE.includes(color) && !currentCustom.includes(color)) {
      updates.customColors = [...currentCustom, color];
    }
    onUpdate(updates);
  };

  const handleBarreColorChange = (color: string) => {
    const currentCustom = chord.customColors || [];
    const updates: Partial<ChordState> = { barreColor: color };
    if (!COLOR_PALETTE.includes(color) && !currentCustom.includes(color)) {
      updates.customColors = [...currentCustom, color];
    }
    onUpdate(updates);
  };

  const handleArrowColorChange = (color: string) => {
    const currentCustom = chord.customColors || [];
    const arrows = [...(chord.arrows || [])];
    const updates: Partial<ChordState> = {};
    if (arrows.length > 0) {
      arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], color };
      updates.arrows = arrows;
    }
    if (!COLOR_PALETTE.includes(color) && !currentCustom.includes(color)) {
      updates.customColors = [...currentCustom, color];
    }
    onUpdate(updates);
  };

  const handleCapoColorChange = (color: string) => {
    const currentCustom = chord.customColors || [];
    const updates: Partial<ChordState> = {
      capoColor: color,
      capo: { ...(chord.capo || DEFAULT_CAPO), color }
    };
    if (!COLOR_PALETTE.includes(color) && !currentCustom.includes(color)) {
      updates.customColors = [...currentCustom, color];
    }
    onUpdate(updates);
  };

  const handleCapoNameColorChange = (color: string) => {
    const currentCustom = chord.customColors || [];
    const updates: Partial<ChordState> = {
      capo: { ...(chord.capo || DEFAULT_CAPO), capoNameColor: color }
    };
    if (!COLOR_PALETTE.includes(color) && !currentCustom.includes(color)) {
      updates.customColors = [...currentCustom, color];
    }
    onUpdate(updates);
  };

  const adjustCapoNameFontSize = (amount: number) => {
    const defaultSize = Math.max(8, Math.round((chord.fretFontSize || 14) * 0.7));
    const current = chord.capo?.capoNameFontSize ?? defaultSize;
    const next = Math.max(6, Math.min(40, current + amount));
    onUpdate({ capo: { ...(chord.capo || DEFAULT_CAPO), capoNameFontSize: next } });
  };

  const adjustIndividualDotSize = (delta: number) => {
    const currentSize = chord.individualDotSize ?? 15;
    const newSize = Math.max(1, Math.min(80, currentSize + delta));
    const newFingers = chord.fingers.map(f => {
      if (f.isIndividualBall || f.value === '●') {
        return { ...f, size: newSize };
      }
      return f;
    });
    const newMarkerSizes = (chord.bottomMarkerSizes || []).map((size, idx) => {
      if (chord.bottomMarkers[idx] === '●') {
        return newSize;
      }
      return size;
    });
    onUpdate({ 
      individualDotSize: newSize, 
      fingers: newFingers,
      bottomMarkerSizes: newMarkerSizes.length > 0 ? newMarkerSizes : undefined
    });
  };

  const handleDotColorChange = (color: string) => {
    const newFingers = chord.fingers.map(f => {
      if (f.isIndividualBall || f.value === '●') {
        return { ...f, color };
      }
      return f;
    });
    const newMarkerColors = (chord.bottomMarkerColors || []).map((col, idx) => {
      if (chord.bottomMarkers[idx] === '●') {
        return color;
      }
      return col;
    });
    const currentCustom = chord.customColors || [];
    const updates: Partial<ChordState> = {
      individualDotColor: color,
      fingers: newFingers,
      bottomMarkerColors: newMarkerColors.length > 0 ? newMarkerColors : undefined
    };
    if (!COLOR_PALETTE.includes(color) && !currentCustom.includes(color)) {
      updates.customColors = [...currentCustom, color];
    }
    onUpdate(updates);
  };

  const adjustDim = (key: keyof ChordState, amount: number, min: number = 0.5, max: number = 2) => {
    const current = chord[key] as number;
    const val = Number((current + amount).toFixed(2));
    if (val >= min && val <= max) {
      onUpdate({ [key]: val });
    }
  };

  const adjustValue = (key: 'nameFontSize' | 'fretFontSize' | 'fingerFontSize' | 'markerFontSize' | 'startFret' | 'lineThickness' | 'nutThickness', amount: number, min: number, max: number) => {
    const current = (chord[key] as number) || 0;
    const val = Number((current + amount).toFixed(1));
    if (val >= min && val <= max) {
      onUpdate({ [key]: val });
    }
  };

  const adjustBarreThickness = (amount: number) => {
    const current = chord.barre.thickness || 14;
    const next = Math.max(2, Math.min(60, current + amount));
    onUpdate({ barre: { ...chord.barre, thickness: next } });
  };

  const adjustCapoThickness = (amount: number) => {
    const current = chord.capo?.thickness || 16;
    const next = Math.max(2, Math.min(60, current + amount));
    onUpdate({ capo: { ...(chord.capo || DEFAULT_CAPO), thickness: next } });
  };

  const adjustOffset = (key: 'nameOffset' | 'markerOffset' | 'fretOffset', value: number) => {
    const limits = {
      nameOffset: { min: -100, max: 150 },
      markerOffset: { min: -100, max: 150 },
      fretOffset: { min: -100, max: 100 }
    };
    const limit = limits[key as keyof typeof limits];
    if (value >= limit.min && value <= limit.max) {
      onUpdate({ [key]: value });
    }
  };

  const adjustGrid = (key: 'strings' | 'frets', amount: number) => {
    const current = chord[key] || (key === 'strings' ? 6 : 5);
    const next = Math.max(1, Math.min(20, current + amount));
    
    const updates: Partial<ChordState> = { [key]: next };
    
    // Garantir que os arrays tenham tamanho suficiente
    if (key === 'strings' && next > chord.bottomMarkers.length) {
      updates.bottomMarkers = [...chord.bottomMarkers, ...Array(next - chord.bottomMarkers.length).fill('')];
    }
    if (key === 'frets' && next > chord.fretLabels.length) {
      updates.fretLabels = [...chord.fretLabels, ...Array(next - chord.fretLabels.length).fill('')];
    }
    
    onUpdate(updates);
  };


  const handlePickerSelect = (color: string) => {
    const updates: Partial<ChordState> = {};
    if (activePicker === 'main') updates.mainColor = color;
    if (activePicker === 'name') updates.nameColor = color;
    if (activePicker === 'barre') updates.barreColor = color;
    if (activePicker === 'capo') {
      updates.capoColor = color;
      updates.capo = { ...(chord.capo || DEFAULT_CAPO), color };
    }
    if (activePicker === 'capoName') {
      updates.capo = { ...(chord.capo || DEFAULT_CAPO), capoNameColor: color };
    }
    if (activePicker === 'arrow') {
      // Atualizar cor da última seta ou da selecionada (usaremos a última para simplicidade se não houver seleção)
      const arrows = [...(chord.arrows || [])];
      if (arrows.length > 0) {
        arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], color };
        updates.arrows = arrows;
      }
    }
    if (activePicker === 'editing') updates.editingColor = color;
    if (activePicker === 'bg') updates.backgroundColor = color;
    if (activePicker === 'marker') updates.markerColor = color;
    if (activePicker === 'stringColor') {
      updates.selectedStringColor = color;
      updates.isStringColoringActive = true;
    }
    if (activePicker === 'tabNumberColor') {
      updates.selectedNumberColor = color;
      updates.isNumberColoringActive = true;
    }
    if (activePicker === 'individualDot') {
      updates.individualDotColor = color;
      updates.fingers = chord.fingers.map(f => {
        if (f.isIndividualBall || f.value === '●') {
          return { ...f, color };
        }
        return f;
      });
      updates.bottomMarkerColors = (chord.bottomMarkerColors || []).map((col, idx) => {
        if (chord.bottomMarkers[idx] === '●') {
          return color;
        }
        return col;
      });
    }
    if (activePicker === 'uiPrimary') {
      onUpdateUITheme({ 
        ...uiTheme, 
        primaryColor: color, 
        headerAccent: color, 
        presetName: 'Personalizado' 
      });
      setActivePicker(null);
      return;
    }
    if (activePicker === 'uiSidebar') {
      const isDark = isColorDark(color);
      onUpdateUITheme({ 
        ...uiTheme, 
        sidebarBg: color, 
        sidebarTheme: isDark ? 'dark' : 'light',
        presetName: 'Personalizado' 
      });
      setActivePicker(null);
      return;
    }
    if (activePicker === 'uiIconTitle') {
      onUpdateUITheme({ 
        ...uiTheme, 
        iconTitleColor: color, 
        presetName: 'Personalizado' 
      });
      setActivePicker(null);
      return;
    }
    if (activePicker === 'uiWorkspace') {
      onUpdateUITheme({ 
        ...uiTheme, 
        workspaceBg: color, 
        presetName: 'Personalizado' 
      });
      setActivePicker(null);
      return;
    }

    if (activePicker === 'nut') {
      updates.nutColor = color;
    }

    // Adicionar à lista de cores personalizadas se não estiver lá e não estiver na paleta padrão
    const currentCustom = chord.customColors || [];
    if (!COLOR_PALETTE.includes(color) && !currentCustom.includes(color)) {
      updates.customColors = [...currentCustom, color];
    }

    onUpdate(updates);
    setActivePicker(null);
  };

  return (
    <div className={`space-y-6 pb-12 ${isGrafiteEscuro ? 'theme-grafite-escuro' : ''}`}>
      {/* Modais de Seleção de Cor */}
      {activePicker === 'nut' && (
        <HoneycombColorPicker 
          title="Cor da Linha Inicial (Nut)"
          currentColor={chord.nutColor || chord.mainColor || '#000000'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'uiPrimary' && (
        <HoneycombColorPicker 
          title="Cor de Destaque da Interface"
          currentColor={uiTheme.primaryColor}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'uiSidebar' && (
        <HoneycombColorPicker 
          title="Cor da Barra Lateral da Interface"
          currentColor={uiTheme.sidebarBg}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'uiWorkspace' && (
        <HoneycombColorPicker 
          title="Cor da Área de Trabalho da Interface"
          currentColor={uiTheme.workspaceBg}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'uiIconTitle' && (
        <HoneycombColorPicker 
          title="Cor dos Títulos dos Ícones"
          currentColor={sectionTitleColor || '#22c55e'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'main' && (
        <HoneycombColorPicker 
          title="Cores do Gráfico"
          currentColor={chord.mainColor}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'name' && (
        <HoneycombColorPicker 
          title="Cor do Nome do Acorde"
          currentColor={chord.nameColor}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'barre' && (
        <HoneycombColorPicker 
          title="Cor da Pestana"
          currentColor={chord.barreColor}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'capo' && (
        <HoneycombColorPicker 
          title="Cor do Capotraste"
          currentColor={chord.capoColor || '#000000'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'capoName' && (
        <HoneycombColorPicker 
          title="Cor do Texto do Capotraste"
          currentColor={chord.capo?.capoNameColor || '#FFFFFF'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'arrow' && (
        <HoneycombColorPicker 
          title="Cor da Seta"
          currentColor={(chord.arrows && chord.arrows.length > 0) ? chord.arrows[chord.arrows.length - 1].color : '#000000'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'editing' && (
        <HoneycombColorPicker 
          title="Cor do Número dos Dedos"
          currentColor={chord.editingColor}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'bg' && (
        <HoneycombColorPicker 
          title="Cor de Fundo"
          currentColor={chord.backgroundColor}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'marker' && (
        <HoneycombColorPicker 
          title="Cor da Base"
          currentColor={chord.markerColor}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'stringColor' && (
        <HoneycombColorPicker 
          title="Cor da Corda"
          currentColor={chord.selectedStringColor || '#000000'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'tabNumberColor' && (
        <HoneycombColorPicker 
          title="Cor do Número"
          currentColor={chord.selectedNumberColor || '#dc2626'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}
      {activePicker === 'individualDot' && (
        <HoneycombColorPicker 
          title="Cor da Bola Individual"
          currentColor={chord.individualDotColor || '#16a34a'}
          onClose={() => setActivePicker(null)}
          onSelect={handlePickerSelect}
        />
      )}

      {/* Quick Actions */}
      <section className="space-y-2">
        <button
          id="btn-limpar-edicoes"
          onClick={onClearEdits}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-white rounded-lg text-xs font-bold transition-all shadow-sm group"
          title="Limpar as edições dos dedos, base, nome, número da casa e setas para iniciar a edição de outro acorde, preservando todas as configurações do gráfico"
        >
          <Eraser size={16} className="group-hover:rotate-12 transition-transform" />
          <span>LIMPAR EDIÇÕES</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            id="btn-desfazer"
            onClick={onUndo}
            disabled={!canUndo}
            className={`flex items-center justify-center gap-2 px-3 py-2 border rounded-lg text-xs font-bold transition-all shadow-sm ${
              canUndo 
              ? 'bg-white border-indigo-200 text-indigo-600 hover:bg-indigo-50' 
              : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
            }`}
            title="Desfazer Ação (Ctrl+Z)"
          >
            <Undo2 size={16} /> Desfazer
          </button>
          <button
            id="btn-limpar-grafico"
            onClick={onReset}
            className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-red-100 text-red-500 rounded-lg text-xs font-bold hover:bg-red-50 transition-all shadow-sm"
            title="Voltar para o gráfico padrão inicial"
          >
            <Trash2 size={16} /> Limpar Tudo
          </button>
        </div>
      </section>

      {/* CONFIGURAÇÕES DA INTERFACE DO APP */}
      <section id="secao-configuracoes-interface" className="space-y-2">
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-2" style={sectionLabelStyle}>
          <Sliders size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> CONFIGURAÇÕES DA INTERFACE DO APP
        </label>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 shadow-sm space-y-3">
          {/* Opção COR */}
          <button
            id="btn-opcao-cor-interface"
            type="button"
            onClick={() => setShowUIColors(prev => !prev)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-slate-50 active:scale-[0.99] transition-all shadow-sm cursor-pointer group"
            title="Clique na opção COR para exibir ou ocultar as opções de cores para a interface do aplicativo"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Palette size={16} className="text-indigo-600 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-700 uppercase group-hover:text-indigo-600 transition-colors">
                COR
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 font-semibold truncate max-w-[95px]">
                {uiTheme.presetName || 'Personalizado'}
              </span>
              <div 
                className="w-5 h-5 rounded-full border border-slate-300 shadow-xs ring-2 ring-white shrink-0"
                style={{ backgroundColor: uiTheme.primaryColor }}
                title={`Cor atual da interface: ${uiTheme.primaryColor}`}
              />
              <ChevronDown 
                size={16} 
                className={`text-slate-400 transition-transform duration-200 ${showUIColors ? 'rotate-180 text-indigo-600' : ''}`}
              />
            </div>
          </button>

          {/* Painel com as Opções de Cores para a Interface do Aplicativo */}
          {showUIColors && (
            <div id="painel-cores-interface" className="pt-2 border-t border-slate-200/80 space-y-4 animate-in fade-in duration-200">
              {/* Temas / Paleta rápida de cores da interface */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">
                    Temas de Cores da Interface
                  </span>
                  <span className="text-[9px] text-slate-400 font-medium">12 opções</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {UI_THEME_PRESETS.map((preset) => {
                    const isSelected = uiTheme.presetName === preset.name || 
                      (uiTheme.primaryColor === preset.primaryColor && uiTheme.sidebarBg === preset.sidebarBg);
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          onUpdateUITheme({
                            primaryColor: preset.primaryColor,
                            sidebarBg: preset.sidebarBg,
                            sidebarTheme: preset.sidebarTheme,
                            workspaceBg: preset.workspaceBg,
                            headerAccent: preset.headerAccent,
                            presetName: preset.name,
                            iconTitleColor: preset.iconTitleColor
                          });
                        }}
                        className={`flex items-center gap-2 p-2 rounded-lg border text-left transition-all cursor-pointer shadow-xs ${
                          isSelected
                            ? 'bg-white border-indigo-400 ring-2 ring-indigo-100 shadow-sm'
                            : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white'
                        }`}
                        title={preset.description || preset.name}
                      >
                        <div 
                          className="w-5 h-5 rounded-md border border-black/10 shrink-0 flex items-center justify-center shadow-xs"
                          style={{ backgroundColor: preset.previewColor }}
                        >
                          {isSelected && <Check size={12} className="text-white drop-shadow stroke-[3]" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[10px] font-bold text-slate-700 truncate leading-tight">
                            {preset.name}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ajustes Avançados de Cores */}
              <div className="pt-2 border-t border-slate-200/80 space-y-2.5">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight block">
                  Cores Personalizadas da Interface
                </span>

                {/* 1. Cor de Destaque / Botões */}
                <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-600 uppercase">Cor de Destaque</span>
                    <button
                      type="button"
                      onClick={() => setActivePicker('uiPrimary')}
                      className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Mais Cores...
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    {['#4f46e5', '#059669', '#0284c7', '#dc2626', '#7c3aed', '#ea580c', '#db2777', '#475569'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => onUpdateUITheme({ ...uiTheme, primaryColor: c, headerAccent: c, presetName: 'Personalizado' })}
                        className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                          uiTheme.primaryColor === c ? 'ring-2 ring-indigo-500 scale-110 border-indigo-500' : 'border-slate-300 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                    ))}
                  </div>
                </div>

                {/* 2. Cor da Área de Trabalho (Fundo do App) */}
                <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-600 uppercase">Fundo da Edição (Workspace)</span>
                    <button
                      type="button"
                      onClick={() => setActivePicker('uiWorkspace')}
                      className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Mais Cores...
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    {['#f1f5f9', '#ffffff', '#e2e8f0', '#fef3c7', '#ecfdf5', '#f0f9ff', '#1e293b', '#09090b'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => onUpdateUITheme({ ...uiTheme, workspaceBg: c, presetName: 'Personalizado' })}
                        className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                          uiTheme.workspaceBg === c ? 'ring-2 ring-indigo-500 scale-110 border-indigo-500' : 'border-slate-300 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c }}
                        title={c}
                      />
                    ))}
                  </div>
                </div>

                {/* 3. Cor da Barra Lateral */}
                <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-600 uppercase">Fundo da Barra Lateral</span>
                    <button
                      type="button"
                      onClick={() => setActivePicker('uiSidebar')}
                      className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Mais Cores...
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    {['#ffffff', '#f8fafc', '#fffbeb', '#f5efe6', '#334155', '#1e293b', '#0f172a', '#09090b'].map((c) => {
                      const isDark = isColorDark(c);
                      return (
                        <button
                          key={c}
                          type="button"
                          onClick={() => onUpdateUITheme({ 
                            ...uiTheme, 
                            sidebarBg: c, 
                            sidebarTheme: isDark ? 'dark' : 'light',
                            presetName: 'Personalizado' 
                          })}
                          className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                            uiTheme.sidebarBg === c ? 'ring-2 ring-indigo-500 scale-110 border-indigo-500' : 'border-slate-300 hover:scale-105'
                          }`}
                          style={{ backgroundColor: c }}
                          title={c}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* 4. Cor dos Títulos dos Ícones */}
                <div className="p-2 bg-white rounded-lg border border-slate-200 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-slate-600 uppercase">Cor dos Títulos dos Ícones</span>
                    <button
                      type="button"
                      onClick={() => setActivePicker('uiIconTitle')}
                      className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Mais Cores...
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    {['#22c55e', '#38bdf8', '#f59e0b', '#ec4899', '#a855f7', '#64748b', '#ffffff', '#000000'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => onUpdateUITheme({ 
                          ...uiTheme, 
                          iconTitleColor: c, 
                          presetName: 'Personalizado' 
                        })}
                        className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${
                          sectionTitleColor === c ? 'ring-2 ring-emerald-500 scale-110 border-emerald-500' : 'border-slate-300 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c }}
                        title={c === '#22c55e' ? 'Verde Vibrante (Modo Grafite)' : c}
                      />
                    ))}
                  </div>
                </div>

                {/* Botão Restaurar Padrão da Interface */}
                <button
                  type="button"
                  onClick={() => onUpdateUITheme(DEFAULT_UI_THEME)}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:text-slate-800 transition-all shadow-xs cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>RESTAURAR PADRÃO DA INTERFACE</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* GIRAR */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <RotateCw size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> GIRAR
        </label>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 shadow-sm space-y-4">
          {/* POSIÇÃO DO GRÁFICO */}
          <div>
            <span className="text-[10px] font-bold uppercase block mb-2 tracking-tight text-slate-700">POSIÇÃO DO GRÁFICO</span>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-lg border border-slate-200">
              <button
                onClick={() => onUpdate({ orientation: 'vertical' })}
                className={`flex flex-col items-center gap-1 py-2 rounded-lg border transition-all text-[9px] font-bold uppercase ${
                  chord.orientation === 'vertical' 
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-sm ring-2 ring-indigo-50' 
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-500'
                }`}
              >
                <div className="w-3 h-5 border-2 border-current rounded-sm opacity-60"></div>
                Vertical
              </button>
              <button
                onClick={() => onUpdate({ orientation: 'horizontal-left' })}
                className={`flex flex-col items-center gap-1 py-2 rounded-lg border transition-all text-[9px] font-bold uppercase ${
                  chord.orientation === 'horizontal-left' 
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-sm ring-2 ring-indigo-50' 
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-500'
                }`}
                title="Girar para a Esquerda (Nut na Esquerda)"
              >
                <div className="w-5 h-3 border-2 border-current rounded-sm border-l-4 opacity-60"></div>
                Horiz. Esq
              </button>
              <button
                onClick={() => onUpdate({ orientation: 'horizontal-right' })}
                className={`flex flex-col items-center gap-1 py-2 rounded-lg border transition-all text-[9px] font-bold uppercase ${
                  chord.orientation === 'horizontal-right' 
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-sm ring-2 ring-indigo-50' 
                  : 'bg-transparent border-transparent text-slate-400 hover:text-slate-500'
                }`}
                title="Girar para a Direita (Nut na Direita)"
              >
                <div className="w-5 h-3 border-2 border-current rounded-sm border-r-4 opacity-60"></div>
                Horiz. Dir
              </button>
            </div>
          </div>

          {/* GIRAR GRÁFICO E NOME */}
          <div className="flex flex-col gap-1 pt-2 border-t border-slate-200/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">GIRAR GRÁFICO E NOME</span>
              <input
                type="checkbox"
                className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-indigo-500 focus:ring-indigo-500"
                checked={chord.isRotateChartAndName || false}
                onChange={(e) => onUpdate({ isRotateChartAndName: e.target.checked })}
              />
            </div>
            <span className="text-[10px] text-slate-400">Ativa a rotação física completa do diagrama que gira o gráfico e o nome do acorde em bloco</span>
          </div>

          {/* GIRAR NÚMEROS DOS DEDOS */}
          <div className="pt-2 border-t border-slate-200/60">
            <span className="text-[10px] font-bold uppercase block mb-2 tracking-tight text-slate-700">GIRAR NÚMEROS DOS DEDOS</span>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button 
                type="button"
                onClick={() => onUpdate({ fingerNumbersRotation: (((chord.fingerNumbersRotation ?? chord.textRotation ?? 0) - 90 + 360) % 360) })}
                className="p-2 hover:bg-indigo-50 rounded-md text-indigo-600 transition-all flex-1 flex justify-center cursor-pointer"
                title="Girar Números dos Dedos para Esquerda"
              >
                <RotateCcw size={18} />
              </button>
              <div className="px-4 text-xs font-bold text-slate-600 min-w-[60px] text-center font-mono">
                {((chord.fingerNumbersRotation ?? chord.textRotation ?? 0))}°
              </div>
              <button 
                type="button"
                onClick={() => onUpdate({ fingerNumbersRotation: (((chord.fingerNumbersRotation ?? chord.textRotation ?? 0) + 90) % 360) })}
                className="p-2 hover:bg-indigo-50 rounded-md text-indigo-600 transition-all flex-1 flex justify-center cursor-pointer"
                title="Girar Números dos Dedos para Direita"
              >
                <RotateCw size={18} />
              </button>
            </div>
          </div>

          {/* GIRAR LETRAS DA BASE */}
          <div className="pt-2 border-t border-slate-200/60">
            <span className="text-[10px] font-bold uppercase block mb-2 tracking-tight text-slate-700">GIRAR LETRAS DA BASE</span>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button 
                type="button"
                onClick={() => onUpdate({ baseLettersRotation: (((chord.baseLettersRotation ?? chord.textRotation ?? 0) - 90 + 360) % 360) })}
                className="p-2 hover:bg-indigo-50 rounded-md text-indigo-600 transition-all flex-1 flex justify-center cursor-pointer"
                title="Girar Letras da Base para Esquerda"
              >
                <RotateCcw size={18} />
              </button>
              <div className="px-4 text-xs font-bold text-slate-600 min-w-[60px] text-center font-mono">
                {((chord.baseLettersRotation ?? chord.textRotation ?? 0))}°
              </div>
              <button 
                type="button"
                onClick={() => onUpdate({ baseLettersRotation: (((chord.baseLettersRotation ?? chord.textRotation ?? 0) + 90) % 360) })}
                className="p-2 hover:bg-indigo-50 rounded-md text-indigo-600 transition-all flex-1 flex justify-center cursor-pointer"
                title="Girar Letras da Base para Direita"
              >
                <RotateCw size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FUNÇÃO TABLATURA */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Music size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> FUNÇÃO TABLATURA
        </label>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-600 font-medium">Ativar Modo Tablatura</span>
            <input
              type="checkbox"
              className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500"
              checked={chord.isTablatureMode || false}
              onChange={(e) => onUpdate({ isTablatureMode: e.target.checked })}
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-slate-600 font-medium">Editar Letra das Cordas (Base)</span>
            <input
              type="checkbox"
              className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500"
              checked={chord.isEditingBaseLetters || false}
              onChange={(e) => onUpdate({ isEditingBaseLetters: e.target.checked })}
            />
          </div>

          <div className="flex flex-col gap-1 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 font-medium">Escrever Letras entre Espaços no Local dos Dedos</span>
              <input
                type="checkbox"
                className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500"
                checked={chord.isEditingFingerLetters || false}
                onChange={(e) => onUpdate({ isEditingFingerLetters: e.target.checked })}
              />
            </div>
            <span className="text-[10px] text-slate-400">Habilita a digitação de letras e texto personalizado nas casas dos dedos, integrada com a rotação</span>
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-sm text-slate-600 font-medium">Mudar Cor de um Número</span>
                <span className="text-[10px] text-slate-400">Clique em um número para alterar sua cor sem mudar seu valor</span>
              </div>
              <input
                type="checkbox"
                className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500"
                checked={chord.isNumberColoringActive || false}
                onChange={(e) => onUpdate({ isNumberColoringActive: e.target.checked })}
              />
            </div>

            {chord.isNumberColoringActive && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">PALETA DE CORES DO NÚMERO</span>
                  <button 
                    onClick={() => setActivePicker('tabNumberColor')}
                    className="w-6 h-6 rounded-full border border-slate-200 shadow-sm transition-transform hover:scale-110 active:scale-95"
                    style={{ backgroundColor: chord.selectedNumberColor || '#dc2626' }}
                    title="Escolher Cor Personalizada"
                  />
                </div>
                <div className="flex flex-wrap gap-2 justify-between">
                  {COLOR_PALETTE.map((color) => (
                    <button
                      key={color}
                      onClick={() => onUpdate({ selectedNumberColor: color })}
                      className={`w-6 h-6 rounded-full border transition-all ${
                        (chord.selectedNumberColor || '#dc2626') === color 
                        ? 'ring-2 ring-indigo-500 ring-offset-1 scale-110' 
                        : 'border-slate-200 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Estilo da Fonte */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <SpellCheck size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Estilo da Fonte
        </label>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 shadow-sm space-y-3">
          <select 
            className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
            value={chord.fontFamily}
            onChange={(e) => onUpdate({ fontFamily: e.target.value })}
            style={{ fontFamily: chord.fontFamily }}
          >
            {FONT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value} style={{ fontFamily: opt.value }}>
                {opt.name}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <div className="flex bg-white border border-slate-200 rounded-lg p-1 flex-1">
              <button
                onClick={() => onUpdate({ fontWeight: chord.fontWeight === 'bold' ? 'normal' : 'bold' })}
                className={`flex-1 flex items-center justify-center py-1.5 rounded transition-all ${chord.fontWeight === 'bold' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-400 hover:bg-slate-50'}`}
                title="Negrito"
              >
                <Bold size={16} />
              </button>
              <button
                onClick={() => onUpdate({ fontWeight: chord.fontWeight === '900' ? 'bold' : '900' })}
                className={`flex-1 flex items-center justify-center py-1.5 rounded transition-all ${chord.fontWeight === '900' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-400 hover:bg-slate-50'}`}
                title="Extra Negrito"
              >
                <Type size={16} strokeWidth={3} />
              </button>
              <button
                onClick={() => onUpdate({ italic: !chord.italic })}
                className={`flex-1 flex items-center justify-center py-1.5 rounded transition-all ${chord.italic ? 'bg-indigo-100 text-indigo-700' : 'text-slate-400 hover:bg-slate-50'}`}
                title="Itálico"
              >
                <Italic size={16} />
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/60">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold uppercase text-slate-600">Espessura Extra</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-200/70 text-slate-700 font-bold">{chord.textThickness}px</span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                type="button"
                onClick={() => {
                  const current = chord.textThickness || 0;
                  const next = Math.max(0, Math.min(3, Number((current - 0.1).toFixed(1))));
                  onUpdate({ textThickness: next });
                }}
                className="p-1.5 rounded transition-colors cursor-pointer bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 shadow-xs"
                title="Diminuir espessura (-)"
              >
                <Minus size={14} />
              </button>
              <input 
                type="range" 
                min="0" 
                max="3" 
                step="0.1" 
                className="flex-1 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" 
                value={chord.textThickness} 
                onChange={(e) => onUpdate({ textThickness: parseFloat(e.target.value) })} 
              />
              <button 
                type="button"
                onClick={() => {
                  const current = chord.textThickness || 0;
                  const next = Math.max(0, Math.min(3, Number((current + 0.1).toFixed(1))));
                  onUpdate({ textThickness: next });
                }}
                className="p-1.5 rounded transition-colors cursor-pointer bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 shadow-xs"
                title="Aumentar espessura (+)"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projetos do Sistema */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Library size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Projetos do Sistema
        </label>
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 shadow-sm space-y-4">
          {/* COM PREENCHIMENTO */}
          <div className="space-y-2">
            <button
              onClick={() => onUpdate({ fillFingers: true, fillMarkers: true })}
              className="flex items-center justify-between w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm group"
            >
              <span>PROJETOS DO SISTEMA COM PREENCHIMENTO</span>
              <Plus size={14} className="text-slate-300 group-hover:text-indigo-500" />
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {SYSTEM_PROJECTS.filter(p => p.fillFingers).map((project, idx) => (
                <button
                  key={idx}
                  onClick={() => onUpdate({ 
                    ...project, 
                    strings: project.strings || 6, 
                    frets: project.frets || 5,
                    nutColor: project.nutColor || project.mainColor
                  })}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm group"
                >
                  <span>{project.name}</span>
                  <Plus size={12} className="text-slate-300 group-hover:text-indigo-500" />
                </button>
              ))}
            </div>
          </div>

          {/* SEM PREENCHIMENTO */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => onUpdate({ fillFingers: false, fillMarkers: false })}
              className="flex items-center justify-between w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm group"
            >
              <span>PROJETOS DO SISTEMA SEM PREENCHIMENTO</span>
              <Plus size={14} className="text-slate-300 group-hover:text-indigo-500" />
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {SYSTEM_PROJECTS.filter(p => !p.fillFingers).map((project, idx) => (
                <button
                  key={idx}
                  onClick={() => onUpdate({ 
                    ...project, 
                    strings: project.strings || 6, 
                    frets: project.frets || 5,
                    nutColor: project.nutColor || project.mainColor
                  })}
                  className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all shadow-sm group"
                >
                  <span>{project.name}</span>
                  <Plus size={12} className="text-slate-300 group-hover:text-indigo-500" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Identificação */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Tag size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Identificação
        </label>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Nome do Acorde"
            className="w-full px-3 py-2 border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={chord.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            style={{ fontFamily: chord.fontFamily }}
          />
          {/* CASA INICIAL COM OPÇÃO COR DA LINHA INICIAL */}
          <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span 
                id="label-casa-inicial"
                className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 label-casa-inicial ${
                  isGrafiteEscuro ? 'text-black' : 'icon-title-label'
                }`} 
                style={isGrafiteEscuro ? { color: '#000000' } : sectionLabelStyle}
              >
                <Hash 
                  size={14} 
                  className={isGrafiteEscuro ? "text-black shrink-0" : (sectionTitleColor ? "shrink-0" : "text-slate-400 shrink-0")} 
                  style={isGrafiteEscuro ? { color: '#000000', stroke: '#000000' } : sectionIconStyle} 
                /> 
                CASA INICIAL
              </span>
              <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
                <button 
                  onClick={() => onUpdate({ startFret: 1 })}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer ${
                    chord.startFret === 1 ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-400 hover:text-slate-500'
                  }`}
                  title="Casa 1 (com Nut / Linha Inicial)"
                >
                  1 (COM NUT)
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
              <span className={`text-[10px] uppercase tracking-wider font-bold ${
                isGrafiteEscuro ? 'text-white font-extrabold' : 'text-slate-700'
              }`}>
                CASA INICIAL PERSONALIZADA:
              </span>
              <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-xs">
                <button 
                  onClick={() => adjustValue('nutThickness', -1, 1, 30)}
                  className="p-1 hover:bg-slate-50 rounded text-slate-600 transition-all cursor-pointer"
                  title="Diminuir espessura (-)"
                >
                  <Minus size={14} />
                </button>
                <div className="w-8 text-center font-mono text-[10px] text-slate-700 font-bold">
                  {chord.nutThickness}
                </div>
                <button 
                  onClick={() => adjustValue('nutThickness', 1, 1, 30)}
                  className="p-1 hover:bg-slate-50 rounded text-slate-600 transition-all cursor-pointer"
                  title="Aumentar espessura (+)"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Opção COR DA LINHA INICIAL */}
            <div className="pt-2 border-t border-slate-200/60 space-y-2">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  id="btn-cor-linha-inicial"
                  onClick={() => setShowNutColorPalette(prev => !prev)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all shadow-xs cursor-pointer group"
                  title="Clique em COR DA LINHA INICIAL para exibir ou ocultar a paleta de cores"
                >
                  <Palette size={14} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                  <span className="text-xs font-bold text-slate-700 uppercase group-hover:text-indigo-600 transition-colors">
                    COR DA LINHA INICIAL
                  </span>
                  <div 
                    className="w-5 h-5 rounded-full border border-slate-300 shadow-xs ml-1 ring-2 ring-white shrink-0"
                    style={{ backgroundColor: chord.nutColor || chord.mainColor || '#000000' }}
                  />
                  <ChevronDown 
                    size={14} 
                    className={`text-slate-400 transition-transform duration-200 ${showNutColorPalette ? 'rotate-180 text-indigo-600' : ''}`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setActivePicker('nut')}
                  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer"
                  title="Mais cores personalizadas"
                >
                  Mais Cores...
                </button>
              </div>

              {/* Paleta de cores que aparece ao clicar */}
              {showNutColorPalette && (
                <div id="paleta-cores-linha-inicial" className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2 animate-in fade-in duration-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Paleta de Cores da Linha Inicial
                  </span>
                  <div className="grid grid-cols-6 gap-2">
                    {[...COLOR_PALETTE, ...(chord.customColors || [])].map((color) => {
                      const isSelected = (chord.nutColor || chord.mainColor || '#000000') === color;
                      return (
                        <button
                          key={color}
                          type="button"
                          onClick={() => handleNutColorChange(color)}
                          className={`w-7 h-7 rounded-full border transition-all cursor-pointer hover:scale-110 ${
                            isSelected
                              ? 'ring-2 ring-indigo-500 ring-offset-2 scale-110 border-indigo-500'
                              : 'border-slate-200 shadow-xs'
                          }`}
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setActivePicker('nut')}
                      className="w-7 h-7 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer hover:border-slate-400"
                      title="Mais cores"
                    >
                      <Plus size={14} className="text-slate-400" />
                    </button>
                  </div>
                </div>
              )}

              {/* Opção para Cobrir as Pontas das Linhas */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-200/60">
                <div className="flex flex-col pr-2">
                  <span className={`text-xs font-bold ${
                    isGrafiteEscuro ? 'text-white font-extrabold' : 'text-slate-800'
                  }`}>
                    Cobrir Pontas das Linhas
                  </span>
                  <span className={`text-[10px] leading-tight ${
                    isGrafiteEscuro ? 'text-slate-200 font-medium' : 'text-slate-400'
                  }`}>
                    A cor da linha inicial cobre perfeitamente as pontas das linhas horizontais e verticais
                  </span>
                </div>
                <input
                  type="checkbox"
                  id="check-cobrir-pontas-linhas"
                  className="w-4 h-4 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500 shrink-0"
                  checked={chord.coverNutLineEnds !== false}
                  onChange={(e) => onUpdate({ coverNutLineEnds: e.target.checked })}
                  title="Marque para a linha inicial cobrir as pontas das linhas"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FUNÇÃO BOLA INDIVIDUAL */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider" style={sectionLabelStyle}>
            <CircleDot size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> FUNÇÃO BOLA INDIVIDUAL
          </label>
          <input
            type="checkbox"
            className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500"
            checked={chord.isIndividualDotActive || false}
            onChange={(e) => onUpdate({ isIndividualDotActive: e.target.checked })}
            title="Ativar/Desativar Função Bola Individual"
          />
        </div>
        <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold ${
              isGrafiteEscuro ? 'text-slate-100' : 'text-slate-700'
            }`}>
              Ativar no Gráfico
            </span>
            <input
              type="checkbox"
              className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500"
              checked={chord.isIndividualDotActive || false}
              onChange={(e) => onUpdate({ isIndividualDotActive: e.target.checked })}
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className={`text-xs font-semibold uppercase ${
              isGrafiteEscuro ? 'text-slate-200' : 'text-slate-600 font-medium'
            }`}>
              Tamanho da Bolinha
            </span>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-sm">
              <button 
                type="button"
                onClick={() => adjustIndividualDotSize(-1)} 
                className="p-1 hover:bg-slate-50 rounded text-slate-600 transition-colors"
                title="Diminuir tamanho (-)"
              >
                <Minus size={14} />
              </button>
              <div className="w-10 text-center font-mono text-xs text-slate-700 font-semibold">
                {chord.individualDotSize ?? 15}
              </div>
              <button 
                type="button"
                onClick={() => adjustIndividualDotSize(1)} 
                className="p-1 hover:bg-slate-50 rounded text-slate-600 transition-colors"
                title="Aumentar tamanho (+)"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowDotColorPalette(prev => !prev)}
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all shadow-sm cursor-pointer group"
                title="Clique no local COR para exibir ou ocultar a paleta de cores"
              >
                <Palette size={14} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
                <span className="text-xs font-bold text-slate-700 uppercase group-hover:text-indigo-600 transition-colors">COR</span>
                <div 
                  className="w-5 h-5 rounded-full border border-slate-300 shadow-sm ml-1"
                  style={{ backgroundColor: chord.individualDotColor || '#16a34a' }}
                />
              </button>

              <button
                type="button"
                onClick={() => setActivePicker('individualDot')}
                className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
              >
                Mais Cores...
              </button>
            </div>

            {showDotColorPalette && (
              <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Paleta de Cores da Bolinha
                </span>
                <div className="grid grid-cols-6 gap-2">
                  {[...COLOR_PALETTE, ...(chord.customColors || [])].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => handleDotColorChange(color)}
                      className={`w-7 h-7 rounded-full border transition-all hover:scale-110 ${
                        (chord.individualDotColor || '#16a34a') === color
                          ? 'ring-2 ring-indigo-500 ring-offset-2 scale-110 border-indigo-500'
                          : 'border-slate-200 shadow-xs'
                      }`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                  <button
                    type="button"
                    onClick={() => setActivePicker('individualDot')}
                    className="w-7 h-7 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center hover:scale-110 transition-transform"
                    title="Mais cores"
                  >
                    <Plus size={14} className="text-slate-400" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Tamanho da Fonte */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Baseline size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Tamanho da Fonte
        </label>
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
          {[
            { label: 'Nome', key: 'nameFontSize', icon: CaseSensitive, min: 8, max: 120, step: 2 },
            { label: 'Casas', key: 'fretFontSize', icon: Hash, min: 6, max: 60, step: 1 },
            { label: 'Dedos', key: 'fingerFontSize', icon: Disc, min: 6, max: 80, step: 2 },
            { label: 'Base', key: 'markerFontSize', icon: ALargeSmall, min: 6, max: 60, step: 2 }
          ].map(field => (
            <div key={field.key} className="flex flex-col gap-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase flex items-center gap-1">
                <field.icon size={12} /> {field.label}
              </span>
              <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 shadow-sm">
                <button onClick={() => adjustValue(field.key as any, -field.step, field.min, field.max)} className="p-1 hover:bg-slate-50 rounded text-slate-600"><ZoomOut size={14}/></button>
                <div className="flex-1 text-center font-mono text-[10px] text-slate-700 font-semibold">{chord[field.key as keyof ChordState] as number}</div>
                <button onClick={() => adjustValue(field.key as any, field.step, field.min, field.max)} className="p-1 hover:bg-slate-50 rounded text-slate-600"><ZoomIn size={14}/></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Preenchimentos */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Disc size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> PREENCHIMENTOS
        </label>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">PREENCHIMENTO DOS DEDOS</span>
            <input
              type="checkbox"
              className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-indigo-500"
              checked={chord.fillFingers}
              onChange={(e) => onUpdate({ fillFingers: e.target.checked })}
            />
          </div>

          <div className="flex flex-col gap-1 pt-3 border-t border-slate-200/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">PREENCHIMENTO DA BASE</span>
              <input
                type="checkbox"
                className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-indigo-500 focus:ring-indigo-500"
                checked={chord.fillMarkers || false}
                onChange={(e) => onUpdate({ fillMarkers: e.target.checked })}
              />
            </div>
            <span className="text-[10px] text-slate-400">Preenche os marcadores e letras na parte inferior (base) com um fundo circular sólido colorido</span>
          </div>
        </div>
      </section>

      {/* Pestana */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider" style={sectionLabelStyle}>
            <Layers size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> PESTANA
          </label>
          <button 
            type="button"
            onClick={() => setShowBarreColorPalette(prev => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-slate-50 transition-all shadow-xs cursor-pointer group"
            title="Clique para exibir as cores primárias e a opção + (mais cores) da Pestana"
          >
            <span className="text-[10px] font-bold text-slate-600 uppercase group-hover:text-indigo-600">COR:</span>
            <div 
              className="w-4 h-4 rounded-full border border-slate-300 shadow-xs ring-1 ring-white"
              style={{ backgroundColor: chord.barreColor }}
            />
            <ChevronDown size={12} className={`text-slate-400 transition-transform ${showBarreColorPalette ? 'rotate-180 text-indigo-600' : ''}`} />
          </button>
        </div>

        {/* Paleta de Cores Primárias da Pestana */}
        {showBarreColorPalette && (
          <div className="mb-3 p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Cores Primárias da Pestana
              </span>
              <button
                type="button"
                onClick={() => setActivePicker('barre')}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1 cursor-pointer"
                title="Mais cores personalizadas (+)"
              >
                <Plus size={12} /> Mais Cores...
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[...COLOR_PALETTE, ...(chord.customColors || [])].map((color) => {
                const isSelected = chord.barreColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleBarreColorChange(color)}
                    className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 cursor-pointer ${
                      isSelected ? 'border-slate-800 ring-2 ring-indigo-200 scale-105' : 'border-slate-200'
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                );
              })}
              <button
                type="button"
                onClick={() => setActivePicker('barre')}
                className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative cursor-pointer ${
                  ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.barreColor)
                    ? 'border-slate-800 ring-2 ring-indigo-200'
                    : ''
                }`}
                style={{
                  background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.barreColor)
                    ? chord.barreColor
                    : 'linear-gradient(45deg, #f3f4f6, #ffffff)'
                }}
                title="Mais Cores (+)"
              >
                <Plus
                  size={16}
                  className={
                    ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.barreColor)
                      ? 'text-white mix-blend-difference'
                      : 'text-slate-400'
                  }
                />
              </button>
            </div>
          </div>
        )}
        <div className="space-y-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <span className={`text-sm font-semibold ${
              isGrafiteEscuro ? 'text-slate-100' : 'text-slate-600 font-medium'
            }`}>
              Ativar Pestana
            </span>
            <input
              type="checkbox"
              className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300"
              checked={chord.barre.active}
              onChange={(e) => onUpdate({ barre: { ...chord.barre, active: e.target.checked } })}
            />
          </div>

          {chord.barre.active && (
            <div className="space-y-4 pt-3 border-t border-slate-200/60">
              <div className="space-y-2">
                <span className={`text-[10px] font-bold uppercase block tracking-tight ${
                  isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'
                }`}>
                  GROSSURA DA PESTANA
                </span>
                <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
                  <button onClick={() => adjustBarreThickness(-2)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                    <Minus size={16}/>
                  </button>
                  <div className="flex-1 text-center font-medium text-xs text-slate-600">
                    {chord.barre.thickness}px
                  </div>
                  <button onClick={() => adjustBarreThickness(2)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                    <Plus size={16}/>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className={`text-[10px] font-bold uppercase shrink-0 ${
                  isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'
                }`}>
                  CASA:
                </span>
                <div className="relative flex-1">
                  <select 
                    className="w-full appearance-none bg-white border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-700 font-medium focus:ring-2 focus:ring-indigo-100 outline-none transition-all shadow-sm"
                    value={chord.barre.fret}
                    onChange={(e) => onUpdate({ barre: { ...chord.barre, fret: parseInt(e.target.value) } })}
                  >
                    {Array.from({ length: chord.frets || 5 }).map((_, f) => (
                      <option key={f} value={f}>{f + 1}ª Casa</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className={`text-[10px] font-bold uppercase shrink-0 ${
                  isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'
                }`}>
                  INÍCIO:
                </span>
                <div className="relative flex-1">
                  <select 
                    className="w-full appearance-none bg-white border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-700 font-medium focus:ring-2 focus:ring-indigo-100 outline-none transition-all shadow-sm"
                    value={chord.barre.startString}
                    onChange={(e) => onUpdate({ barre: { ...chord.barre, startString: parseInt(e.target.value) } })}
                  >
                    {Array.from({ length: chord.strings || 6 }).map((_, s) => (
                      <option key={s} value={s}>Corda {s + 1}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className={`text-[10px] font-bold uppercase shrink-0 ${
                  isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'
                }`}>
                  FIM:
                </span>
                <div className="relative flex-1">
                  <select 
                    className="w-full appearance-none bg-white border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-700 font-medium focus:ring-2 focus:ring-indigo-100 outline-none transition-all shadow-sm"
                    value={chord.barre.endString}
                    onChange={(e) => onUpdate({ barre: { ...chord.barre, endString: parseInt(e.target.value) } })}
                  >
                    {Array.from({ length: chord.strings || 6 }).map((_, s) => (
                      <option key={s} value={s}>Corda {s + 1}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Setas Indicativas */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider" style={sectionLabelStyle}>
            <ArrowUpDown size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> SETAS INDICATIVAS
          </label>
          <button 
            type="button"
            onClick={() => setShowArrowColorPalette(prev => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-slate-50 transition-all shadow-xs cursor-pointer group"
            title="Clique para exibir as cores primárias e a opção + (mais cores) das Setas"
          >
            <span className="text-[10px] font-bold text-slate-600 uppercase group-hover:text-indigo-600">COR:</span>
            <div 
              className="w-4 h-4 rounded-full border border-slate-300 shadow-xs ring-1 ring-white"
              style={{ backgroundColor: (chord.arrows && chord.arrows.length > 0) ? chord.arrows[chord.arrows.length - 1].color : '#000000' }}
            />
            <ChevronDown size={12} className={`text-slate-400 transition-transform ${showArrowColorPalette ? 'rotate-180 text-indigo-600' : ''}`} />
          </button>
        </div>

        {/* Paleta de Cores Primárias das Setas */}
        {showArrowColorPalette && (
          <div className="mb-3 p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Cores Primárias das Setas
              </span>
              <button
                type="button"
                onClick={() => setActivePicker('arrow')}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1 cursor-pointer"
                title="Mais cores personalizadas (+)"
              >
                <Plus size={12} /> Mais Cores...
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[...COLOR_PALETTE, ...(chord.customColors || [])].map((color) => {
                const currentArrowColor = (chord.arrows && chord.arrows.length > 0) ? chord.arrows[chord.arrows.length - 1].color : '#000000';
                const isSelected = currentArrowColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleArrowColorChange(color)}
                    className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 cursor-pointer ${
                      isSelected ? 'border-slate-800 ring-2 ring-indigo-200 scale-105' : 'border-slate-200'
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                );
              })}
              <button
                type="button"
                onClick={() => setActivePicker('arrow')}
                className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative cursor-pointer ${
                  ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                    (chord.arrows && chord.arrows.length > 0) ? chord.arrows[chord.arrows.length - 1].color : '#000000'
                  )
                    ? 'border-slate-800 ring-2 ring-indigo-200'
                    : ''
                }`}
                style={{
                  background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                    (chord.arrows && chord.arrows.length > 0) ? chord.arrows[chord.arrows.length - 1].color : '#000000'
                  )
                    ? ((chord.arrows && chord.arrows.length > 0) ? chord.arrows[chord.arrows.length - 1].color : '#000000')
                    : 'linear-gradient(45deg, #f3f4f6, #ffffff)'
                }}
                title="Mais Cores (+)"
              >
                <Plus
                  size={16}
                  className={
                    ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                      (chord.arrows && chord.arrows.length > 0) ? chord.arrows[chord.arrows.length - 1].color : '#000000'
                    )
                      ? 'text-white mix-blend-difference'
                      : 'text-slate-400'
                  }
                />
              </button>
            </div>
          </div>
        )}
        
        <div className="space-y-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <button
            onClick={() => {
              const currentArrowColor = (chord.arrows && chord.arrows.length > 0) 
                ? chord.arrows[chord.arrows.length - 1].color 
                : '#000000';
              const newArrow = {
                id: Math.random().toString(36).substr(2, 9),
                string: 0,
                fret: (chord.frets && chord.frets >= 5) ? 4 : Math.max(0, (chord.frets || 5) - 1),
                direction: 'right' as const,
                size: 24,
                color: currentArrowColor,
                text: '',
                active: true
              };
              onUpdate({ arrows: [...(chord.arrows || []), newArrow] });
            }}
            className="w-full flex items-center justify-center gap-2 bg-white border border-indigo-200 text-indigo-600 py-2 rounded-lg text-xs font-bold hover:bg-indigo-50 transition-all shadow-sm"
          >
            <Plus size={16} /> ADICIONAR SETA
          </button>

          {(chord.arrows || []).length > 0 && (
            <div className="space-y-4 pt-3 border-t border-slate-200/60">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">GIRAR A SETA</span>
                <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
                  {[
                    { dir: 'up', icon: ArrowUpToLine, label: 'Cima' },
                    { dir: 'right', icon: ArrowLeftRight, label: 'Dir', rotate: 90 },
                    { dir: 'down', icon: ArrowDownToLine, label: 'Baixo' },
                    { dir: 'left', icon: ArrowLeftRight, label: 'Esq', rotate: 270 }
                  ].map((d) => (
                    <button
                      key={d.dir}
                      onClick={() => {
                        const arrows = [...(chord.arrows || [])];
                        arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], direction: d.dir as any };
                        onUpdate({ arrows });
                      }}
                      className={`flex-1 flex items-center justify-center py-2 rounded-md transition-all ${
                        (chord.arrows || [])[(chord.arrows || []).length - 1].direction === d.dir 
                        ? 'bg-indigo-100 text-indigo-600' 
                        : 'text-slate-400 hover:bg-slate-50'
                      }`}
                      title={d.label}
                    >
                      <d.icon size={18} style={d.rotate ? { transform: `rotate(${d.rotate}deg)` } : {}} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase block tracking-tight">TAMANHO DA SETA</span>
                <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
                  <button 
                    onClick={() => {
                      const arrows = [...(chord.arrows || [])];
                      arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], size: Math.max(10, arrows[arrows.length - 1].size - 2) };
                      onUpdate({ arrows });
                    }} 
                    className="p-1 hover:bg-slate-50 rounded text-slate-400"
                  >
                    <Minus size={16}/>
                  </button>
                  <div className="flex-1 text-center font-medium text-xs text-slate-600">
                    {(chord.arrows || [])[(chord.arrows || []).length - 1].size}px
                  </div>
                  <button 
                    onClick={() => {
                      const arrows = [...(chord.arrows || [])];
                      arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], size: Math.min(100, arrows[arrows.length - 1].size + 2) };
                      onUpdate({ arrows });
                    }} 
                    className="p-1 hover:bg-slate-50 rounded text-slate-400"
                  >
                    <Plus size={16}/>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">ESCREVER NA SETA</span>
                <input
                  type="text"
                  placeholder="Editar frase na seta..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                  value={(chord.arrows || [])[(chord.arrows || []).length - 1].text || ''}
                  onChange={(e) => {
                    const arrows = [...(chord.arrows || [])];
                    arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], text: e.target.value };
                    onUpdate({ arrows });
                  }}
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-sm text-slate-600 font-medium">CABEÇA DE SETA (SÓ PONTA)</span>
                <input
                  type="checkbox"
                  className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300"
                  checked={(chord.arrows || [])[(chord.arrows || []).length - 1].onlyHead || false}
                  onChange={(e) => {
                    const arrows = [...(chord.arrows || [])];
                    arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], onlyHead: e.target.checked };
                    onUpdate({ arrows });
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Corda</span>
                  <select
                    className="w-full text-xs px-2 py-1 border border-slate-200 rounded"
                    value={(chord.arrows || [])[(chord.arrows || []).length - 1].string}
                    onChange={(e) => {
                      const arrows = [...(chord.arrows || [])];
                      arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], string: parseInt(e.target.value) };
                      onUpdate({ arrows });
                    }}
                  >
                    {Array.from({ length: chord.strings || 6 }).map((_, s) => (
                      <option key={s} value={s}>Corda {s + 1}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Casa</span>
                  <select
                    className="w-full text-xs px-2 py-1 border border-slate-200 rounded"
                    value={(chord.arrows || [])[(chord.arrows || []).length - 1].fret}
                    onChange={(e) => {
                      const arrows = [...(chord.arrows || [])];
                      arrows[arrows.length - 1] = { ...arrows[arrows.length - 1], fret: parseInt(e.target.value) };
                      onUpdate({ arrows });
                    }}
                  >
                    {Array.from({ length: chord.frets || 5 }).map((_, f) => (
                      <option key={f} value={f}>Casa {f + 1}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={() => {
                  const arrows = [...(chord.arrows || [])];
                  arrows.pop();
                  onUpdate({ arrows });
                }}
                className="w-full flex items-center justify-center gap-1 text-red-500 text-[10px] font-bold hover:text-red-600 pt-2 transition-colors"
              >
                <Trash2 size={12} /> REMOVER ÚLTIMA SETA
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Mudar Cor de uma Corda */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center gap-1.5 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider" style={sectionLabelStyle}>
            <PaintBucket size={14} className={`shrink-0 ${isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"}`} style={sectionIconStyle} /> MUDAR COR DE UMA CORDA
          </label>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase ${isGrafiteEscuro ? 'text-slate-200' : 'text-slate-400'}`}>PINTAR COM:</span>
            <button 
              onClick={() => setActivePicker('stringColor')}
              className="w-6 h-6 rounded-full border border-slate-200 shadow-sm transition-transform hover:scale-110 active:scale-95"
              style={{ backgroundColor: chord.selectedStringColor || '#000000' }}
              title="Cor de pintura da corda"
            />
          </div>
        </div>
        <div className="space-y-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className={`text-sm ${isGrafiteEscuro ? 'text-slate-100 font-semibold' : 'text-slate-600 font-medium'}`}>Modo Pintura de Cordas</span>
              <span className={`text-[10px] ${isGrafiteEscuro ? 'text-slate-300' : 'text-slate-400'}`}>Clique na corda para alterar sua cor</span>
            </div>
            <input
              type="checkbox"
              className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300 focus:ring-2 focus:ring-indigo-100"
              checked={chord.isStringColoringActive || false}
              onChange={(e) => onUpdate({ isStringColoringActive: e.target.checked })}
            />
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200/60">
            <span className={`text-[10px] font-bold uppercase block tracking-tight ${isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'}`}>Atalhos de Cores</span>
            <div className="flex flex-wrap gap-2 justify-between">
              {['#000000', '#dc2626', '#2563eb', '#16a34a', '#ea580c', '#eab308', '#9333ea', '#64748b'].map((color) => (
                <button
                  key={color}
                  onClick={() => onUpdate({ selectedStringColor: color, isStringColoringActive: true })}
                  className={`w-6 h-6 rounded-full border transition-all ${
                    chord.selectedStringColor === color && chord.isStringColoringActive
                      ? 'ring-2 ring-indigo-500 scale-110 border-indigo-500'
                      : 'border-slate-300 hover:scale-105 hover:border-slate-400'
                  }`}
                  style={{ backgroundColor: color }}
                  title={`Selecionar ${color}`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={() => {
                onUpdate({ stringColors: [], stringColorsGrid: {} });
              }}
              className="w-full py-1.5 px-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-lg text-[10px] font-bold transition-all text-center shadow-sm"
            >
              RESTAURAR CORES DAS CORDAS
            </button>
          </div>
        </div>
      </section>

      {/* Capotraste */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider" style={sectionLabelStyle}>
            <MoveVertical size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> FUNÇÃO CAPOTRASTE
          </label>
          <button 
            type="button"
            onClick={() => setShowCapoColorPalette(prev => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-slate-50 transition-all shadow-xs cursor-pointer group"
            title="Clique para exibir as cores primárias e a opção + (mais cores) do Capotraste"
          >
            <span className="text-[10px] font-bold text-slate-600 uppercase group-hover:text-indigo-600">COR:</span>
            <div 
              className="w-4 h-4 rounded-full border border-slate-300 shadow-xs ring-1 ring-white"
              style={{ backgroundColor: chord.capoColor || '#000000' }}
            />
            <ChevronDown size={12} className={`text-slate-400 transition-transform ${showCapoColorPalette ? 'rotate-180 text-indigo-600' : ''}`} />
          </button>
        </div>

        {/* Paleta de Cores Primárias do Capotraste */}
        {showCapoColorPalette && (
          <div className="mb-3 p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Cores Primárias do Capotraste
              </span>
              <button
                type="button"
                onClick={() => setActivePicker('capo')}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1 cursor-pointer"
                title="Mais cores personalizadas (+)"
              >
                <Plus size={12} /> Mais Cores...
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[...COLOR_PALETTE, ...(chord.customColors || [])].map((color) => {
                const currentCapoColor = chord.capoColor || chord.capo?.color || '#000000';
                const isSelected = currentCapoColor === color;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => handleCapoColorChange(color)}
                    className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 cursor-pointer ${
                      isSelected ? 'border-slate-800 ring-2 ring-indigo-200 scale-105' : 'border-slate-200'
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                );
              })}
              <button
                type="button"
                onClick={() => setActivePicker('capo')}
                className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative cursor-pointer ${
                  ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                    chord.capoColor || chord.capo?.color || '#000000'
                  )
                    ? 'border-slate-800 ring-2 ring-indigo-200'
                    : ''
                }`}
                style={{
                  background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                    chord.capoColor || chord.capo?.color || '#000000'
                  )
                    ? (chord.capoColor || chord.capo?.color || '#000000')
                    : 'linear-gradient(45deg, #f3f4f6, #ffffff)'
                }}
                title="Mais Cores (+)"
              >
                <Plus
                  size={16}
                  className={
                    ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                      chord.capoColor || chord.capo?.color || '#000000'
                    )
                      ? 'text-white mix-blend-difference'
                      : 'text-slate-400'
                  }
                />
              </button>
            </div>
          </div>
        )}
        <div className="space-y-4 p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <span className={`text-sm ${isGrafiteEscuro ? 'text-slate-100 font-semibold' : 'text-slate-600 font-medium'}`}>Ativar Capotraste</span>
            <input
              type="checkbox"
              className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300"
              checked={chord.capo?.active || false}
              onChange={(e) => onUpdate({ capo: { ...(chord.capo || DEFAULT_CAPO), active: e.target.checked } })}
            />
          </div>

          {chord.capo?.active && (
            <div className="space-y-4 pt-3 border-t border-slate-200/60">
              <div className="space-y-2">
                <span className={`text-[10px] font-bold uppercase block tracking-tight ${isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'}`}>GROSSURA DO CAPOTRASTE</span>
                <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
                  <button onClick={() => adjustCapoThickness(-2)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                    <Minus size={16}/>
                  </button>
                  <div className="flex-1 text-center font-medium text-xs text-slate-600">
                    {(chord.capo?.thickness) || 16}px
                  </div>
                  <button onClick={() => adjustCapoThickness(2)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                    <Plus size={16}/>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className={`text-[10px] font-bold uppercase shrink-0 ${isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'}`}>CASA:</span>
                <div className="relative flex-1">
                  <select 
                    className="w-full appearance-none bg-white border border-slate-200 rounded-lg py-2 px-3 text-sm text-slate-700 font-medium focus:ring-2 focus:ring-indigo-100 outline-none transition-all shadow-sm"
                    value={chord.capo?.fret || 0}
                    onChange={(e) => onUpdate({ capo: { ...(chord.capo || DEFAULT_CAPO), fret: parseInt(e.target.value) } })}
                  >
                    {Array.from({ length: chord.frets || 5 }).map((_, f) => (
                      <option key={f} value={f}>{f + 1}ª Casa</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-slate-200/60">
                <div className="flex items-center justify-between">
                  <span className={`text-sm whitespace-nowrap ${isGrafiteEscuro ? 'text-slate-100 font-semibold' : 'text-slate-600 font-medium'}`}>ESCREVER NOME</span>
                  <button 
                    type="button"
                    onClick={() => setShowCapoNameColorPalette(prev => !prev)}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-slate-50 transition-all shadow-xs cursor-pointer group"
                    title="Clique para exibir as cores primárias e a opção + (mais cores) do texto do capotraste"
                  >
                    <span className="text-[10px] font-bold text-slate-600 uppercase group-hover:text-indigo-600">COR:</span>
                    <div 
                      className="w-4 h-4 rounded-full border border-slate-300 shadow-xs ring-1 ring-white"
                      style={{ backgroundColor: chord.capo?.capoNameColor || '#FFFFFF' }}
                    />
                    <ChevronDown size={12} className={`text-slate-400 transition-transform ${showCapoNameColorPalette ? 'rotate-180 text-indigo-600' : ''}`} />
                  </button>
                </div>

                {/* Paleta de Cores Primárias do Nome do Capotraste */}
                {showCapoNameColorPalette && (
                  <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Cores Primárias do Texto
                      </span>
                      <button
                        type="button"
                        onClick={() => setActivePicker('capoName')}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1 cursor-pointer"
                        title="Mais cores personalizadas (+)"
                      >
                        <Plus size={12} /> Mais Cores...
                      </button>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {[...COLOR_PALETTE, ...(chord.customColors || [])].map((color) => {
                        const currentNameColor = chord.capo?.capoNameColor || '#FFFFFF';
                        const isSelected = currentNameColor === color;
                        return (
                          <button
                            key={color}
                            type="button"
                            onClick={() => handleCapoNameColorChange(color)}
                            className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 cursor-pointer ${
                              isSelected ? 'border-slate-800 ring-2 ring-indigo-200 scale-105' : 'border-slate-200'
                            }`}
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => setActivePicker('capoName')}
                        className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative cursor-pointer ${
                          ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                            chord.capo?.capoNameColor || '#FFFFFF'
                          )
                            ? 'border-slate-800 ring-2 ring-indigo-200'
                            : ''
                        }`}
                        style={{
                          background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                            chord.capo?.capoNameColor || '#FFFFFF'
                          )
                            ? (chord.capo?.capoNameColor || '#FFFFFF')
                            : 'linear-gradient(45deg, #f3f4f6, #ffffff)'
                        }}
                        title="Mais Cores (+)"
                      >
                        <Plus
                          size={16}
                          className={
                            ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(
                              chord.capo?.capoNameColor || '#FFFFFF'
                            )
                              ? 'text-white mix-blend-difference'
                              : 'text-slate-400'
                          }
                        />
                      </button>
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  placeholder="Ex: CAP CASA 1ª ou 6º"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                  value={chord.capo?.capoName || ''}
                  onChange={(e) => onUpdate({ capo: { ...(chord.capo || DEFAULT_CAPO), active: true, capoName: e.target.value } })}
                />

                {/* Opção TAMANHO DA LETRA debaixo de ESCREVER NOME */}
                <div className="space-y-2 pt-2 border-t border-slate-200/60">
                  <span className={`text-[10px] font-bold uppercase block tracking-tight ${isGrafiteEscuro ? 'text-slate-200' : 'text-slate-500'}`}>
                    TAMANHO DA LETRA
                  </span>
                  <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
                    <button 
                      type="button"
                      onClick={() => adjustCapoNameFontSize(-1)} 
                      className="p-1 hover:bg-slate-50 rounded text-slate-400 cursor-pointer"
                      title="Diminuir tamanho da letra (-)"
                    >
                      <Minus size={16}/>
                    </button>
                    <div className="flex-1 text-center font-medium text-xs text-slate-600 font-mono">
                      {(chord.capo?.capoNameFontSize) || Math.max(8, Math.round((chord.fretFontSize || 14) * 0.7))}px
                    </div>
                    <button 
                      type="button"
                      onClick={() => adjustCapoNameFontSize(1)} 
                      className="p-1 hover:bg-slate-50 rounded text-slate-400 cursor-pointer"
                      title="Aumentar tamanho da letra (+)"
                    >
                      <Plus size={16}/>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className={`text-sm ${isGrafiteEscuro ? 'text-slate-100 font-semibold' : 'text-slate-600 font-medium'}`}>MOSTRAR NOME NO CAPO</span>
                <input
                  type="checkbox"
                  className="w-5 h-5 text-indigo-600 rounded cursor-pointer border-slate-300"
                  checked={chord.capo?.showName || false}
                  onChange={(e) => onUpdate({ capo: { ...(chord.capo || DEFAULT_CAPO), showName: e.target.checked } })}
                />
              </div>
            </div>
          )}
        </div>
      </section>


      {/* Alterar Cor do Nome do Acorde */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <CaseSensitive size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> ALTERAR COR DO NOME DO ACORDE
        </label>
        <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="grid grid-cols-5 gap-2">
            {[...COLOR_PALETTE, ...(chord.customColors || [])].map(color => (
              <button
                key={color}
                className={`w-full aspect-square rounded-full border-2 transition-all hover:scale-110 ${chord.nameColor === color ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-white shadow-sm'}`}
                style={{ backgroundColor: color }}
                onClick={() => onUpdate({ nameColor: color })}
              />
            ))}
            <button
              onClick={() => setActivePicker('name')}
              className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative ${![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.nameColor) ? 'border-indigo-500 ring-2 ring-indigo-100' : ''}`}
              style={{ background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.nameColor) ? chord.nameColor : 'linear-gradient(45deg, #ffffff, #f9fafb)' }}
            >
              <Plus size={16} className={![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.nameColor) ? 'text-white mix-blend-difference' : 'text-slate-400'} />
            </button>
          </div>
        </div>
      </section>

      {/* Cores do Gráfico */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Palette size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Cores do Gráfico
        </label>
        <div className="grid grid-cols-5 gap-2">
          {[...COLOR_PALETTE, ...(chord.customColors || [])].map(color => (
            <button
              key={color}
              className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 ${chord.mainColor === color ? 'border-slate-800' : 'border-slate-200'}`}
              style={{ backgroundColor: color }}
              onClick={() => onUpdate({ mainColor: color })}
            />
          ))}
          <button
            onClick={() => setActivePicker('main')}
            className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative ${![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.mainColor) ? 'border-slate-800 ring-2 ring-indigo-200' : ''}`}
            style={{ background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.mainColor) ? chord.mainColor : 'linear-gradient(45deg, #f3f4f6, #ffffff)' }}
          >
            <Plus size={16} className={![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.mainColor) ? 'text-white mix-blend-difference' : 'text-slate-400'} />
          </button>
        </div>
      </section>

      {/* Alterar Cor do Número dos Dedos */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <CircleDot size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> COR DO NÚMERO DOS DEDOS
        </label>
        <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="grid grid-cols-5 gap-2">
            {[...COLOR_PALETTE, ...(chord.customColors || [])].map(color => (
              <button
                key={color}
                className={`w-full aspect-square rounded-full border-2 transition-all hover:scale-110 ${chord.editingColor === color ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-white shadow-sm'}`}
                style={{ backgroundColor: color }}
                onClick={() => onUpdate({ editingColor: color })}
              />
            ))}
            <button
              onClick={() => setActivePicker('editing')}
              className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative ${![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.editingColor) ? 'border-indigo-500 ring-2 ring-indigo-100' : ''}`}
              style={{ background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.editingColor) ? chord.editingColor : 'linear-gradient(45deg, #ffffff, #f9fafb)' }}
            >
              <Plus size={16} className={![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.editingColor) ? 'text-white mix-blend-difference' : 'text-slate-400'} />
            </button>
          </div>
        </div>
      </section>

      {/* Alterar Cor da Base */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Tag size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> COR DA BASE
        </label>
        <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="grid grid-cols-5 gap-2">
            {[...COLOR_PALETTE, ...(chord.customColors || [])].map(color => (
              <button
                key={color}
                className={`w-full aspect-square rounded-full border-2 transition-all hover:scale-110 ${chord.markerColor === color ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-white shadow-sm'}`}
                style={{ backgroundColor: color }}
                onClick={() => onUpdate({ markerColor: color })}
              />
            ))}
            <button
              onClick={() => setActivePicker('marker')}
              className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative ${![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.markerColor) ? 'border-indigo-500 ring-2 ring-indigo-100' : ''}`}
              style={{ background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.markerColor) ? chord.markerColor : 'linear-gradient(45deg, #ffffff, #f9fafb)' }}
            >
              <Plus size={16} className={![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.markerColor) ? 'text-white mix-blend-difference' : 'text-slate-400'} />
            </button>
          </div>
        </div>
      </section>

      {/* Cor de Fundo */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <PaintBucket size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Cor de Fundo
        </label>
        <div className="grid grid-cols-5 gap-2">
          {[...COLOR_PALETTE, ...(chord.customColors || [])].map(color => (
            <button
              key={color}
              className={`w-full aspect-square rounded-full border-2 transition-transform hover:scale-110 ${chord.backgroundColor === color ? 'border-slate-800' : 'border-slate-200'}`}
              style={{ backgroundColor: color }}
              onClick={() => onUpdate({ backgroundColor: color })}
            />
          ))}
          <button
            onClick={() => setActivePicker('bg')}
            className={`w-full aspect-square rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center transition-transform hover:scale-110 hover:border-slate-400 overflow-hidden relative ${![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.backgroundColor) ? 'border-slate-800 ring-2 ring-indigo-200' : ''}`}
            style={{ background: ![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.backgroundColor) ? chord.backgroundColor : 'linear-gradient(45deg, #f3f4f6, #ffffff)' }}
          >
            <Plus size={16} className={![...COLOR_PALETTE, ...(chord.customColors || [])].includes(chord.backgroundColor) ? 'text-white mix-blend-difference' : 'text-slate-400'} />
          </button>
        </div>
      </section>


      {/* Colocar Mais Casas e Cordas */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Grid size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> COLOCAR MAIS CASAS E CORDAS
        </label>
        <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Cordas</span>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button onClick={() => adjustGrid('strings', -1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Minus size={14}/>
              </button>
              <div className="flex-1 text-center font-mono text-[10px] text-slate-700 font-bold">
                {chord.strings || 6}
              </div>
              <button onClick={() => adjustGrid('strings', 1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Plus size={14}/>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Casas</span>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button onClick={() => adjustGrid('frets', -1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Minus size={14}/>
              </button>
              <div className="flex-1 text-center font-mono text-[10px] text-slate-700 font-bold">
                {chord.frets || 5}
              </div>
              <button onClick={() => adjustGrid('frets', 1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Plus size={14}/>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dimensões */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Maximize size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Dimensões
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Largura</span>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button onClick={() => adjustDim('widthMultiplier', -0.1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Minus size={14}/>
              </button>
              <div className="flex-1 text-center font-mono text-[10px] text-slate-700 font-bold">
                {Math.round(chord.widthMultiplier * 100)}%
              </div>
              <button onClick={() => adjustDim('widthMultiplier', 0.1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Plus size={14}/>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Altura</span>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button onClick={() => adjustDim('heightMultiplier', -0.1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Minus size={14}/>
              </button>
              <div className="flex-1 text-center font-mono text-[10px] text-slate-700 font-bold">
                {Math.round(chord.heightMultiplier * 100)}%
              </div>
              <button onClick={() => adjustDim('heightMultiplier', 0.1)} className="p-1 hover:bg-slate-50 rounded text-slate-400">
                <Plus size={14}/>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Zoom do Acorde */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Scaling size={16} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> ZOOM DO ACORDE
        </label>
        <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
            <button 
              onClick={() => adjustDim('chordSize', -0.1, 0.2, 3)} 
              className="p-1 hover:bg-slate-50 rounded text-slate-400"
              title="Diminuir"
            >
              <Minus size={18}/>
            </button>
            <div className="flex-1 text-center font-medium text-xs text-slate-600">
              {Math.round(chord.chordSize * 100)}%
            </div>
            <button 
              onClick={() => adjustDim('chordSize', 0.1, 0.2, 3)} 
              className="p-1 hover:bg-slate-50 rounded text-slate-400"
              title="Aumentar"
            >
              <Plus size={18}/>
            </button>
          </div>
        </div>
      </section>

      {/* Espessura das Linhas do Gráfico */}
      <section>
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <PenTool size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> ESPESSURA DAS LINHAS DO GRÁFICO
        </label>
        <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1.5 shadow-sm">
            <button 
              onClick={() => adjustValue('lineThickness', -0.5, 0.5, 10)} 
              className="p-1 hover:bg-slate-50 rounded text-slate-400"
            >
              <Minus size={18}/>
            </button>
            <div className="flex-1 text-center font-medium text-xs text-slate-600">
              {chord.lineThickness}px
            </div>
            <button 
              onClick={() => adjustValue('lineThickness', 0.5, 0.5, 10)} 
              className="p-1 hover:bg-slate-50 rounded text-slate-400"
            >
              <Plus size={18}/>
            </button>
          </div>
        </div>
      </section>

      {/* Ajustes de Proximidade */}
      <section id="section-ajustes-proximidade">
        <label 
          className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3 transition-colors" 
          style={sectionLabelStyle}
          data-section-title="true"
        >
          <MoveVertical 
            size={16} 
            className={`shrink-0 transition-colors ${isGrafiteEscuro ? 'text-[#22c55e]' : 'text-slate-400'}`}  
            style={sectionIconStyle} 
          /> 
          AJUSTES DE PROXIMIDADE
        </label>
        <div className="space-y-3">
          {/* NOME (TOPO) */}
          <div className={`p-4 rounded-xl border shadow-sm relative overflow-hidden group transition-colors ${
            isGrafiteEscuro 
              ? 'bg-slate-900/80 border-slate-800 text-slate-200' 
              : 'bg-slate-50/50 border-slate-100 text-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-4">
              <span className={`text-[10px] font-bold uppercase tracking-tight ${
                isGrafiteEscuro ? 'text-slate-300' : 'text-slate-500'
              }`}>NOME (TOPO)</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                isGrafiteEscuro 
                  ? 'bg-slate-800 text-[#22c55e] border-slate-700 font-bold' 
                  : 'bg-slate-200/50 text-slate-600 border-slate-200'
              }`}>{chord.nameOffset}px</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowDownToLine 
                size={16} 
                className={`shrink-0 transition-colors ${isGrafiteEscuro ? 'text-[#22c55e]' : 'text-indigo-500'}`} 
                style={isGrafiteEscuro ? { color: '#22c55e', stroke: '#22c55e' } : undefined}
              />
              <button 
                onClick={() => adjustOffset('nameOffset', chord.nameOffset - 1)}
                className={`p-1 rounded transition-colors font-bold text-lg cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'hover:bg-emerald-950/60 text-[#22c55e]' 
                    : 'hover:bg-indigo-100 text-indigo-600'
                }`}
              >
                <Minus size={14} />
              </button>
              <input 
                type="range" 
                min="-100" 
                max="150" 
                step="1" 
                className={`flex-1 h-1.5 rounded-lg appearance-none cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'bg-slate-800 accent-[#22c55e]' 
                    : 'bg-slate-200 accent-indigo-600'
                }`} 
                value={chord.nameOffset} 
                onChange={(e) => adjustOffset('nameOffset', parseInt(e.target.value))} 
              />
              <button 
                onClick={() => adjustOffset('nameOffset', chord.nameOffset + 1)}
                className={`p-1 rounded transition-colors font-bold text-lg cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'hover:bg-emerald-950/60 text-[#22c55e]' 
                    : 'hover:bg-indigo-100 text-indigo-600'
                }`}
              >
                <Plus size={14} />
              </button>
              <ArrowUpToLine size={16} className={`${isGrafiteEscuro ? 'text-slate-500' : 'text-slate-400'} shrink-0`} />
            </div>
          </div>

          {/* NÚMEROS DA CASA (ESQ.) */}
          <div className={`p-4 rounded-xl border shadow-sm relative transition-colors ${
            isGrafiteEscuro 
              ? 'bg-slate-900/80 border-slate-800 text-slate-200' 
              : 'bg-slate-50/50 border-slate-100 text-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-4">
              <span className={`text-[10px] font-bold uppercase tracking-tight ${
                isGrafiteEscuro ? 'text-slate-300' : 'text-slate-500'
              }`}>NÚMEROS DA CASA (ESQ.)</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                isGrafiteEscuro 
                  ? 'bg-slate-800 text-[#22c55e] border-slate-700 font-bold' 
                  : 'bg-slate-200/50 text-slate-600 border-slate-200'
              }`}>{chord.fretOffset}px</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowLeftRight 
                size={16} 
                className={`shrink-0 transition-colors ${isGrafiteEscuro ? 'text-[#22c55e]' : 'text-indigo-500'}`} 
                style={isGrafiteEscuro ? { color: '#22c55e', stroke: '#22c55e' } : undefined}
              />
              <button 
                onClick={() => adjustOffset('fretOffset', chord.fretOffset - 1)}
                className={`p-1 rounded transition-colors font-bold text-lg cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'hover:bg-emerald-950/60 text-[#22c55e]' 
                    : 'hover:bg-indigo-100 text-indigo-600'
                }`}
              >
                <Minus size={14} />
              </button>
              <input 
                type="range" 
                min="-100" 
                max="100" 
                step="1" 
                className={`flex-1 h-1.5 rounded-lg appearance-none cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'bg-slate-800 accent-[#22c55e]' 
                    : 'bg-slate-200 accent-indigo-600'
                }`} 
                value={chord.fretOffset} 
                onChange={(e) => adjustOffset('fretOffset', parseInt(e.target.value))} 
              />
              <button 
                onClick={() => adjustOffset('fretOffset', chord.fretOffset + 1)}
                className={`p-1 rounded transition-colors font-bold text-lg cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'hover:bg-emerald-950/60 text-[#22c55e]' 
                    : 'hover:bg-indigo-100 text-indigo-600'
                }`}
              >
                <Plus size={14} />
              </button>
              <ArrowLeftRight size={16} className={`${isGrafiteEscuro ? 'text-slate-600' : 'text-slate-400 opacity-20'} shrink-0 rotate-90`} />
            </div>
          </div>

          {/* RODAPÉ (BASE) */}
          <div className={`p-4 rounded-xl border shadow-sm relative transition-colors ${
            isGrafiteEscuro 
              ? 'bg-slate-900/80 border-slate-800 text-slate-200' 
              : 'bg-slate-50/50 border-slate-100 text-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-4">
              <span className={`text-[10px] font-bold uppercase tracking-tight ${
                isGrafiteEscuro ? 'text-slate-300' : 'text-slate-500'
              }`}>RODAPÉ (BASE)</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                isGrafiteEscuro 
                  ? 'bg-slate-800 text-[#22c55e] border-slate-700 font-bold' 
                  : 'bg-slate-200/50 text-slate-600 border-slate-200'
              }`}>{chord.markerOffset}px</span>
            </div>
            <div className="flex items-center gap-2">
              <ArrowUpToLine 
                size={16} 
                className={`shrink-0 transition-colors ${isGrafiteEscuro ? 'text-[#22c55e]' : 'text-indigo-500'}`} 
                style={isGrafiteEscuro ? { color: '#22c55e', stroke: '#22c55e' } : undefined}
              />
              <button 
                onClick={() => adjustOffset('markerOffset', chord.markerOffset - 1)}
                className={`p-1 rounded transition-colors font-bold text-lg cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'hover:bg-emerald-950/60 text-[#22c55e]' 
                    : 'hover:bg-indigo-100 text-indigo-600'
                }`}
              >
                <Minus size={14} />
              </button>
              <input 
                type="range" 
                min="-100" 
                max="150" 
                step="1" 
                className={`flex-1 h-1.5 rounded-lg appearance-none cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'bg-slate-800 accent-[#22c55e]' 
                    : 'bg-slate-200 accent-indigo-600'
                }`} 
                value={chord.markerOffset} 
                onChange={(e) => adjustOffset('markerOffset', parseInt(e.target.value))} 
              />
              <button 
                onClick={() => adjustOffset('markerOffset', chord.markerOffset + 1)}
                className={`p-1 rounded transition-colors font-bold text-lg cursor-pointer ${
                  isGrafiteEscuro 
                    ? 'hover:bg-emerald-950/60 text-[#22c55e]' 
                    : 'hover:bg-indigo-100 text-indigo-600'
                }`}
              >
                <Plus size={14} />
              </button>
              <ArrowDownToLine size={16} className={`${isGrafiteEscuro ? 'text-slate-500' : 'text-slate-400'} shrink-0`} />
            </div>
          </div>
        </div>
      </section>

      {/* Projetos Salvos no Automático */}
      <section className="pt-6 border-t border-slate-200">
        <button 
          onClick={onRestoreAutoSave}
          className="w-full flex items-center justify-center gap-2 bg-amber-50 text-amber-700 py-3 rounded-xl font-bold border-2 border-amber-200 hover:bg-amber-100 transition-all shadow-sm group"
        >
          <History size={20} className="group-hover:rotate-[-30deg] transition-transform" />
          <span className="text-xs uppercase tracking-tighter">Projetos Salvos no Automático</span>
        </button>
      </section>

      {/* Acorde Personalizado */}
      <section className="pt-4 border-t border-slate-200">
        <label className="flex items-center gap-2 text-xs font-semibold section-header-title text-slate-500 uppercase tracking-wider mb-3" style={sectionLabelStyle}>
          <Guitar size={14} className={isGrafiteEscuro ? "text-[#22c55e]" : "text-slate-400"} style={sectionIconStyle} /> Acorde Personalizado
        </label>
        <div className="grid grid-cols-1 gap-2 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
          <button
            onClick={onSaveAsDefault}
            className="flex items-center gap-2 w-full px-3 py-2 bg-white border border-indigo-200 rounded-lg text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors shadow-sm"
          >
            <Star size={14} className="fill-indigo-500 text-indigo-500" /> Definir como Padrão
          </button>
          
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onExportProject}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <FileJson size={14} /> Exportar Projeto
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
            >
              <FolderUp size={14} /> Abrir Projeto
            </button>
          </div>
          
          <input type="file" ref={fileInputRef} onChange={onImportProject} accept=".json" className="hidden" />
        </div>
      </section>

      {/* Salvar sem Bordas e Contornos */}
      <section className="pt-4 border-t border-slate-200 space-y-2">
        <button
          id="btn-salvar-sem-bordas"
          type="button"
          onClick={onToggleSaveWithoutBorders}
          className={`w-full flex items-center justify-between gap-2 px-3 py-3 rounded-xl border-2 transition-all shadow-sm cursor-pointer text-left ${
            saveWithoutBorders
              ? (isGrafiteEscuro 
                  ? 'bg-emerald-950/40 border-[#22c55e] text-[#22c55e] shadow-emerald-950/20'
                  : 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-emerald-100')
              : (isGrafiteEscuro
                  ? 'bg-slate-900/90 border-slate-700 text-slate-200 hover:border-slate-600'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50')
          }`}
          title="Clique para ativar/desativar o salvamento sem bordas e contornos"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Crop size={18} className={saveWithoutBorders ? (isGrafiteEscuro ? 'text-[#22c55e]' : 'text-emerald-600') : (isGrafiteEscuro ? 'text-slate-400' : 'text-slate-500')} />
            <span className="text-xs font-bold uppercase tracking-tight">
              SALVAR SEM BORDAS E CONTORNOS
            </span>
          </div>

          <div
            id="quadrinho-salvar-sem-bordas"
            className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
              saveWithoutBorders
                ? (isGrafiteEscuro ? 'bg-[#22c55e] border-[#22c55e] text-black font-extrabold' : 'bg-emerald-600 border-emerald-600 text-white')
                : (isGrafiteEscuro ? 'border-slate-600 bg-slate-800' : 'border-slate-400 bg-white')
            }`}
          >
            {saveWithoutBorders && <Check size={14} strokeWidth={3} />}
          </div>
        </button>

        <p 
          id="aviso-cifras-word"
          className={`text-sm font-bold text-center leading-snug px-1 transition-colors aviso-cifras-word ${
            isGrafiteEscuro ? 'text-[#22c55e]' : 'text-slate-800'
          }`}
          style={isGrafiteEscuro ? { color: '#22c55e' } : undefined}
        >
          ATIVE O ÍCONE ACIMA SOMENTE <br />
          PARA FAZER CIFRAS NO WORD
        </p>
      </section>

      {/* Salvar Acorde em Tamanho */}
      <section className="pt-4 border-t border-emerald-600/30 space-y-2">
        <div 
          id="box-salvar-tamanho"
          className={`p-3 rounded-xl border-2 space-y-2.5 transition-all shadow-xs ${
            isGrafiteEscuro ? 'bg-emerald-950/20' : 'bg-emerald-50/30'
          }`}
          style={{ borderColor: '#059669' }}
        >
          <label 
            id="label-salvar-tamanho"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 label-salvar-tamanho" 
            style={{ color: '#059669' }}
          >
            <Scaling size={15} className="text-emerald-600 shrink-0" style={{ color: '#059669', stroke: '#059669' }} /> 
            <span>SALVAR ACORDE EM TAMANHO:</span>
          </label>
          
          <div className="grid grid-cols-3 gap-1.5 w-full">
            {[
              { id: 'original', label: 'ORIGINAL' },
              { id: 'medio', label: 'MÉDIO' },
              { id: 'pequeno', label: 'PEQUENO' }
            ].map((item) => {
              const isSelected = (exportSize || 'original') === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectExportSize(item.id as 'original' | 'medio' | 'pequeno')}
                  className={`py-2 px-1 text-center rounded-lg text-[10px] sm:text-xs font-bold transition-all shadow-xs cursor-pointer truncate ${
                    isSelected
                      ? 'bg-emerald-600 text-white font-extrabold ring-2 ring-emerald-400 shadow-sm'
                      : (isGrafiteEscuro
                          ? 'bg-slate-900/90 border text-emerald-300 hover:bg-slate-800 hover:text-white hover:border-emerald-500'
                          : 'bg-white border text-emerald-900 hover:bg-emerald-50 hover:border-emerald-600')
                  }`}
                  style={isSelected ? { backgroundColor: '#059669', borderColor: '#059669' } : { borderColor: 'rgba(5, 150, 105, 0.4)' }}
                  title={`Salvar acorde em tamanho ${item.label}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Export */}
      <section className="space-y-2.5">
        <button 
          onClick={() => onExport('png')} 
          className="w-full flex items-center justify-center gap-2 bg-slate-800 text-white py-2.5 rounded-lg font-bold text-xs uppercase hover:bg-slate-900 transition-colors shadow-xs cursor-pointer"
        >
          <Download size={16} /> Salvar como PNG
        </button>
        <button 
          onClick={() => onExport('jpg')} 
          className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-2.5 rounded-lg font-bold text-xs uppercase hover:bg-slate-200 transition-colors shadow-xs cursor-pointer"
        >
          <Download size={16} /> Salvar como JPG
        </button>
        <button 
          onClick={() => onExport('svg')} 
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-lg font-bold text-xs uppercase hover:bg-emerald-700 transition-colors shadow-xs cursor-pointer"
          title="Salvar Acorde em Formato Vetorial SVG"
        >
          <FileCode size={16} /> SALVAR COMO SVG
        </button>
      </section>
    </div>
  );
};

export default Toolbar;
