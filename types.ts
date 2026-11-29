
export type LineThickness = number;
export type Orientation = 'vertical' | 'horizontal-left' | 'horizontal-right';

export interface FingerPosition {
  string: number; // 0 to 5 (E to e)
  fret: number;   // 0 to 4 (in-grid position)
  value: string;  // 1, 2, 3, 4, or empty / '●' / 'O'
  color?: string; // Cor individual para o número do dedo ou bola
  size?: number;  // Tamanho individual para a bola
  isIndividualBall?: boolean; // Novo: Marcador de bola individual
}

export interface BarreConfig {
  active: boolean;
  fret: number; // 0 to 4
  startString: number;
  endString: number;
  thickness: number; // Nova propriedade para controlar a grossura da pestana
}

export interface CapoConfig {
  active: boolean;
  fret: number;
  color: string;
  thickness: number;
  showName: boolean;
  capoName?: string;
  capoNameColor?: string;
  capoNameFontSize?: number;
}

export type ArrowDirection = 'up' | 'down' | 'left' | 'right';

export interface ArrowConfig {
  id: string;
  string: number;
  fret: number;
  direction: ArrowDirection;
  size: number;
  color: string;
  text?: string;
  onlyHead?: boolean;
  active: boolean;
}

export interface ChordState {
  name: string;
  nameFontSize: number;
  fretFontSize: number; // Font size for the fret numbers on the left
  fingerFontSize: number; // New: Font size for the numbers inside the circles
  markerFontSize: number; // New: Font size for the markers at the bottom (X, O, etc)
  fontFamily: string; // New: Global font family for all text elements
  fontWeight: string; // New: Global font weight
  italic: boolean; // New: Global italic style
  textThickness: number; // Novo: Espessura extra do texto (stroke)
  startFret: number;
  nutThickness: number; // New: Thickness of the initial fret (Nut)
  nutColor?: string; // Nova: Cor independente para a linha inicial (Nut)
  coverNutLineEnds?: boolean; // Novo: Faz a cor da linha inicial cobrir as pontas das linhas
  lineThickness: LineThickness;
  mainColor: string;
  nameColor: string; // Nova: Cor independente para o nome do acorde
  barreColor: string; // Nova: Cor independente para a pestana
  capoColor?: string; // Nova: Cor independente para o capotraste
  markerColor: string; // Nova: Cor independente para os marcadores da base
  editingColor: string;
  backgroundColor: string;
  chordSize: number;
  widthMultiplier: number;
  heightMultiplier: number;
  nameOffset: number; // Space between name and grid
  markerOffset: number; // Space between grid and bottom markers
  fretOffset: number; // Space between left fret numbers and grid
  fingers: FingerPosition[];
  fretLabels: string[]; // 5 elements for the left-side circles
  bottomMarkers: string[]; // 6 elements
  strings?: number; // New: Number of strings (vertical lines)
  frets?: number;   // New: Number of frets (horizontal spaces)
  barre: BarreConfig;
  capo?: CapoConfig; // Novo: Configuração do Capotraste
  fillFingers: boolean; // Novo: Se os círculos dos dedos devem ser preenchidos
  fillMarkers: boolean; // Novo: Se os marcadores do rodapé devem ser preenchidos
  orientation: Orientation;
  customColors?: string[]; // Novo: Lista de cores personalizadas usadas no projeto
  isTablatureMode?: boolean; // Novo: Modo Tablatura (remove linhas horizontais do meio)
  isEditingBaseLetters?: boolean; // Novo: Permite digitar letras na base
  isEditingFingerLetters?: boolean; // Novo: Permite escrever letras no local dos dedos (Função Tablatura)
  isRotateChartAndName?: boolean; // Novo: Girar gráfico e nome juntos
  textRotation?: number; // Novo: Rotação dos números e letras (0, 90, 180, 270)
  baseLettersRotation?: number; // Novo: Girar letras da base (0, 90, 180, 270)
  fingerNumbersRotation?: number; // Novo: Girar números dos dedos (0, 90, 180, 270)
  baseTextRotation?: number; // Alias para compatibilidade
  fingerTextRotation?: number; // Alias para compatibilidade
  arrows?: ArrowConfig[]; // Novo: Lista de setas indicativas
  stringColors?: string[]; // Novo: Cores individuais de cada corda
  stringColorsGrid?: { [key: string]: string }; // Novo: Cores segmentadas por traste para cada corda
  isStringColoringActive?: boolean; // Novo: Modo de pintura de cordas ativo
  selectedStringColor?: string; // Novo: Cor da corda selecionada para aplicar
  isNumberColoringActive?: boolean; // Novo: Modo de mudar cor de um número ativo
  selectedNumberColor?: string; // Novo: Cor do número selecionada para aplicar
  isIndividualDotActive?: boolean; // Novo: FUNÇÃO BOLA INDIVIDUAL ativa
  individualDotSize?: number; // Novo: Tamanho da bolinha individual (- e +)
  individualDotColor?: string; // Novo: Cor da bolinha individual (Paleta de cores)
  bottomMarkerColors?: string[]; // Novo: Cores individuais dos marcadores/bolas da base
  bottomMarkerSizes?: number[]; // Novo: Tamanhos individuais dos marcadores/bolas da base
}

export const COLOR_PALETTE = [
  '#000000', // Black
  '#FFFFFF', // White
  '#2563eb', // Blue
  '#dc2626', // Red
  '#16a34a', // Green
  '#9333ea', // Purple
  '#ea580c', // Orange
  '#0891b2', // Cyan
  '#be185d', // Pink
  '#64748b', // Slate
];

export const FONT_OPTIONS = [
  { name: 'Inter (Padrão)', value: "'Inter', sans-serif" },
  { name: 'Arial Black', value: "'Arial Black', 'Arial Bold', sans-serif" },
  { name: 'Montserrat', value: "'Montserrat', sans-serif" },
  { name: 'Oswald', value: "'Oswald', sans-serif" },
  { name: 'Bebas Neue', value: "'Bebas Neue', cursive" },
  { name: 'Impact', value: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" },
  { name: 'Roboto Mono', value: "'Roboto Mono', monospace" },
  { name: 'Georgia', value: "Georgia, serif" },
  { name: 'Playfair Display', value: "'Playfair Display', serif" },
  { name: 'Times New Roman', value: "'Times New Roman', Times, serif" },
  { name: 'Courier New', value: "'Courier New', Courier, monospace" }
];

export interface UITheme {
  primaryColor: string;
  sidebarBg: string;
  sidebarTheme: 'light' | 'dark';
  workspaceBg: string;
  headerAccent: string;
  presetName?: string;
  iconTitleColor?: string; // Cor dos títulos dos ícones/seções (ex: verde #22c55e no Grafite Escuro)
}

export const DEFAULT_UI_THEME: UITheme = {
  primaryColor: '#4f46e5',
  sidebarBg: '#ffffff',
  sidebarTheme: 'light',
  workspaceBg: '#f1f5f9',
  headerAccent: '#4f46e5',
  presetName: 'Índigo (Padrão)'
};

export interface UIThemePreset {
  id: string;
  name: string;
  primaryColor: string;
  sidebarBg: string;
  sidebarTheme: 'light' | 'dark';
  workspaceBg: string;
  headerAccent: string;
  iconTitleColor?: string;
  previewColor: string;
  description?: string;
}

export const UI_THEME_PRESETS: UIThemePreset[] = [
  {
    id: 'indigo',
    name: 'Índigo Padrão',
    primaryColor: '#4f46e5',
    sidebarBg: '#ffffff',
    sidebarTheme: 'light',
    workspaceBg: '#f1f5f9',
    headerAccent: '#4f46e5',
    previewColor: '#4f46e5',
    description: 'Azul clássico padrão do editor'
  },
  {
    id: 'dark',
    name: 'Grafite Escuro',
    primaryColor: '#6366f1',
    sidebarBg: '#0f172a',
    sidebarTheme: 'dark',
    workspaceBg: '#1e293b',
    headerAccent: '#6366f1',
    iconTitleColor: '#22c55e',
    previewColor: '#1e293b',
    description: 'Modo escuro moderno com títulos de ícones em verde vibrante'
  },
  {
    id: 'oled',
    name: 'Preto Total OLED',
    primaryColor: '#38bdf8',
    sidebarBg: '#09090b',
    sidebarTheme: 'dark',
    workspaceBg: '#18181b',
    headerAccent: '#0ea5e9',
    previewColor: '#09090b',
    description: 'Preto profundo com alto contraste'
  },
  {
    id: 'emerald',
    name: 'Verde Esmeralda',
    primaryColor: '#059669',
    sidebarBg: '#ffffff',
    sidebarTheme: 'light',
    workspaceBg: '#ecfdf5',
    headerAccent: '#059669',
    previewColor: '#059669',
    description: 'Tons verdes naturais e harmoniosos'
  },
  {
    id: 'ocean',
    name: 'Azul Oceano',
    primaryColor: '#0284c7',
    sidebarBg: '#ffffff',
    sidebarTheme: 'light',
    workspaceBg: '#f0f9ff',
    headerAccent: '#0284c7',
    previewColor: '#0284c7',
    description: 'Azul celeste cristalino'
  },
  {
    id: 'wood',
    name: 'Madeira Violão',
    primaryColor: '#b45309',
    sidebarBg: '#fffbeb',
    sidebarTheme: 'light',
    workspaceBg: '#fef3c7',
    headerAccent: '#92400e',
    previewColor: '#78350f',
    description: 'Estilo violão de madeira acústica'
  },
  {
    id: 'ruby',
    name: 'Vermelho Rubi',
    primaryColor: '#dc2626',
    sidebarBg: '#ffffff',
    sidebarTheme: 'light',
    workspaceBg: '#fef2f2',
    headerAccent: '#dc2626',
    previewColor: '#dc2626',
    description: 'Tom vibrante e apaixonado'
  },
  {
    id: 'amethyst',
    name: 'Roxo Ametista',
    primaryColor: '#7c3aed',
    sidebarBg: '#ffffff',
    sidebarTheme: 'light',
    workspaceBg: '#f5f3ff',
    headerAccent: '#7c3aed',
    previewColor: '#7c3aed',
    description: 'Roxo nobre e criativo'
  },
  {
    id: 'sunset',
    name: 'Rosa Magenta',
    primaryColor: '#db2777',
    sidebarBg: '#ffffff',
    sidebarTheme: 'light',
    workspaceBg: '#fdf2f8',
    headerAccent: '#db2777',
    previewColor: '#db2777',
    description: 'Rosa energético e marcante'
  },
  {
    id: 'slate',
    name: 'Ardósia Minimalista',
    primaryColor: '#475569',
    sidebarBg: '#f8fafc',
    sidebarTheme: 'light',
    workspaceBg: '#e2e8f0',
    headerAccent: '#334155',
    previewColor: '#475569',
    description: 'Visual sóbrio e profissional'
  },
  {
    id: 'cyber',
    name: 'Cyberpunk Neon',
    primaryColor: '#06b6d4',
    sidebarBg: '#130d22',
    sidebarTheme: 'dark',
    workspaceBg: '#1e1435',
    headerAccent: '#a855f7',
    previewColor: '#a855f7',
    description: 'Tema noturno cibernético'
  },
  {
    id: 'cream',
    name: 'Creme Papel Suave',
    primaryColor: '#4b5563',
    sidebarBg: '#faf8f5',
    sidebarTheme: 'light',
    workspaceBg: '#f5efe6',
    headerAccent: '#374151',
    previewColor: '#d6c7b2',
    description: 'Leve como partitura impressa'
  }
];

export function isColorDark(hexColor: string): boolean {
  if (!hexColor) return false;
  let hex = hexColor.replace('#', '').trim();
  if (hex.length === 3) {
    hex = hex.split('').map(c => c + c).join('');
  }
  if (hex.length !== 6) return false;
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  // Perceived brightness formula
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 135;
}
