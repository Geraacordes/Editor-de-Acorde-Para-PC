import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  BookOpen, 
  Search, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles,
  Upload,
  FileCheck,
  FileText,
  Eye,
  Trash2,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { MANUAL_SECTIONS } from '../src/manualContent';
import { generateManualPdf } from '../src/generateManualPdf';
import { 
  saveOriginalPdf, 
  getOriginalPdf, 
  deleteOriginalPdf, 
  ManualFileMeta 
} from '../src/manualStorage';

interface ManualModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialUploadMode?: boolean;
}

const ManualModal: React.FC<ManualModalProps> = ({ isOpen, onClose, initialUploadMode = false }) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(MANUAL_SECTIONS[0].id);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [storedPdf, setStoredPdf] = useState<{ blob: Blob; meta: ManualFileMeta } | null>(null);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'reader' | 'pdf-preview' | 'uploader'>('reader');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Carregar PDF original armazenado ao abrir o modal
  useEffect(() => {
    if (isOpen) {
      loadStoredPdf();
      if (initialUploadMode) {
        setViewMode('uploader');
      }
    } else {
      if (pdfPreviewUrl) {
        URL.revokeObjectURL(pdfPreviewUrl);
        setPdfPreviewUrl(null);
      }
      setStatusMessage(null);
    }
  }, [isOpen, initialUploadMode]);

  const loadStoredPdf = async () => {
    try {
      const data = await getOriginalPdf();
      if (data) {
        setStoredPdf(data);
        const url = URL.createObjectURL(data.blob);
        setPdfPreviewUrl(url);
        // Se já tem PDF salvo, pode abrir a visualização
        if (!initialUploadMode) {
          setViewMode('pdf-preview');
        }
      } else {
        setStoredPdf(null);
        setPdfPreviewUrl(null);
        setViewMode('uploader');
      }
    } catch (e) {
      console.error('Erro ao carregar PDF original:', e);
    }
  };

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setStatusMessage({
        type: 'error',
        text: 'Por favor, selecione um arquivo válido no formato PDF (.pdf).'
      });
      return;
    }

    try {
      setIsDownloading(true);
      const meta = await saveOriginalPdf(file, file.name);
      const url = URL.createObjectURL(file);
      setStoredPdf({ blob: file, meta });
      setPdfPreviewUrl(url);
      setViewMode('pdf-preview');
      setStatusMessage({
        type: 'success',
        text: `O arquivo original "${file.name}" foi guardado com sucesso no aplicativo com todas as fotos ilustrativas sem nenhuma alteração!`
      });

      // Baixar automaticamente como confirmação
      triggerDownload(file, file.name);
    } catch (err) {
      console.error('Erro ao salvar PDF original:', err);
      setStatusMessage({
        type: 'error',
        text: 'Ocorreu um erro ao salvar o PDF no navegador. Tente novamente.'
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const triggerDownload = (blob: Blob, fileName: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const handleDownloadOriginal = () => {
    if (storedPdf) {
      triggerDownload(storedPdf.blob, storedPdf.meta.fileName);
      setStatusMessage({
        type: 'success',
        text: `Baixando o documento original idêntico: ${storedPdf.meta.fileName}`
      });
    } else {
      // Fallback para gerar PDF se não houver original guardado
      generateFallbackPdf();
    }
  };

  const generateFallbackPdf = () => {
    setIsDownloading(true);
    try {
      generateManualPdf();
    } catch (e) {
      console.error('Erro ao gerar PDF do manual:', e);
      alert('Houve um problema ao gerar o PDF. Você também pode utilizar a opção Imprimir/Salvar em PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDeleteOriginal = async () => {
    if (confirm('Deseja remover o arquivo PDF original guardado neste navegador?')) {
      await deleteOriginalPdf();
      setStoredPdf(null);
      if (pdfPreviewUrl) {
        URL.revokeObjectURL(pdfPreviewUrl);
        setPdfPreviewUrl(null);
      }
      setViewMode('uploader');
      setStatusMessage({
        type: 'info',
        text: 'O arquivo original foi removido. Você pode guardar um novo PDF a qualquer momento.'
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredSections = MANUAL_SECTIONS.filter(section => 
    section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.content.some(c => c.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (section.steps && section.steps.some(s => s.title.toLowerCase().includes(searchTerm.toLowerCase()) || s.desc.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-2xl shadow-2xl flex flex-col w-full max-w-5xl h-[94vh] max-h-[950px] overflow-hidden border border-slate-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Top Header */}
        <div className="px-5 py-3.5 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-600 rounded-xl shadow-inner shrink-0">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/60">
                  {storedPdf ? 'PDF ORIGINAL SALVO' : 'DOCUMENTO ORIGINAL'}
                </span>
                <span className="text-xs text-slate-400">79 Páginas • Fotos Ilustrativas Originais</span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                MANUAL DE EDIÇÃO DE CIFRAS E VIDEOAULAS
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {storedPdf ? (
              <button
                id="btn-modal-download-original"
                onClick={handleDownloadOriginal}
                disabled={isDownloading}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-bold rounded-lg shadow transition-all"
                title="Baixar o arquivo PDF original sem alterações"
              >
                <Download className="w-4 h-4" />
                <span>Baixar PDF Original</span>
              </button>
            ) : (
              <button
                id="btn-modal-guardar-pdf"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-bold rounded-lg shadow transition-all"
                title="Guardar o arquivo PDF original com fotos ilustrativas"
              >
                <Upload className="w-4 h-4" />
                <span>Guardar Arquivo PDF</span>
              </button>
            )}

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 transition-all"
              title="Imprimir visualização"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Imprimir</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors ml-1"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status Notification Banner */}
        {statusMessage && (
          <div className={`px-5 py-2 text-xs flex items-center justify-between gap-2 border-b ${
            statusMessage.type === 'success' 
              ? 'bg-emerald-50 text-emerald-900 border-emerald-200' 
              : statusMessage.type === 'error'
              ? 'bg-rose-50 text-rose-900 border-rose-200'
              : 'bg-blue-50 text-blue-900 border-blue-200'
          }`}>
            <div className="flex items-center gap-2">
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span className="font-medium">{statusMessage.text}</span>
            </div>
            <button 
              onClick={() => setStatusMessage(null)}
              className="text-xs opacity-60 hover:opacity-100 font-semibold px-1"
            >
              ✕
            </button>
          </div>
        )}

        {/* Control & Mode Bar */}
        <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 bg-slate-200/80 p-1 rounded-lg">
            {storedPdf && (
              <button
                onClick={() => setViewMode('pdf-preview')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold text-xs transition-all ${
                  viewMode === 'pdf-preview' 
                    ? 'bg-white text-emerald-700 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Ver PDF Original</span>
              </button>
            )}

            <button
              onClick={() => setViewMode('uploader')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold text-xs transition-all ${
                viewMode === 'uploader' 
                  ? 'bg-white text-emerald-700 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Guardar / Substituir PDF</span>
            </button>

            <button
              onClick={() => setViewMode('reader')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-semibold text-xs transition-all ${
                viewMode === 'reader' 
                  ? 'bg-white text-emerald-700 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Guia por Tópicos</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {storedPdf ? (
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg text-emerald-800 text-[11px]">
                <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span className="font-medium truncate max-w-[200px]" title={storedPdf.meta.fileName}>
                  {storedPdf.meta.fileName}
                </span>
                <span className="text-emerald-600">({formatBytes(storedPdf.meta.fileSize)})</span>
              </div>
            ) : (
              <span className="text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Nenhum PDF guardado ainda
              </span>
            )}
          </div>
        </div>

        {/* Input Oculto de Arquivo */}
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept=".pdf,application/pdf"
          className="hidden"
        />

        {/* Conteúdo Principal conforme viewMode */}
        {viewMode === 'pdf-preview' && pdfPreviewUrl && (
          <div className="flex-1 flex flex-col bg-slate-100 overflow-hidden relative">
            <div className="bg-emerald-900 text-emerald-100 text-xs px-4 py-2 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span>Documento original carregado com todas as fotos, ilustrações e páginas intactas.</span>
              </span>
              <button
                onClick={handleDownloadOriginal}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded flex items-center gap-1 text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar Agora</span>
              </button>
            </div>
            <iframe 
              src={pdfPreviewUrl} 
              title="Manual de Edição em PDF Original"
              className="w-full flex-1 border-none"
            />
          </div>
        )}

        {viewMode === 'uploader' && (
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 flex flex-col items-center justify-center bg-slate-50/70">
            <div className="max-w-2xl w-full bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <BookOpen className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900">
                  Guardar Documento PDF Original do Manual
                </h3>
                <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                  Selecione o arquivo do Manual (.pdf) do seu computador. Ele será armazenado com <strong>100% de fidelidade visual</strong>, mantendo todas as fotos ilustrativas, capturas de tela e páginas exatamente iguais ao documento original, sem nenhuma alteração.
                </p>
              </div>

              {storedPdf ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-left space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-600 text-white rounded-lg">
                        <FileCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{storedPdf.meta.fileName}</h4>
                        <p className="text-xs text-slate-500">
                          Tamanho: {formatBytes(storedPdf.meta.fileSize)} • Guardado no navegador
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleDeleteOriginal}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      title="Excluir arquivo guardado"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="pt-2 border-t border-emerald-200/70 flex flex-wrap gap-2">
                    <button
                      onClick={handleDownloadOriginal}
                      className="flex-1 py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Baixar Documento Original</span>
                    </button>

                    <button
                      onClick={() => setViewMode('pdf-preview')}
                      className="py-2 px-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold text-xs rounded-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Visualizar Páginas</span>
                    </button>

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="py-2 px-3 bg-white hover:bg-slate-50 text-slate-600 border border-slate-300 text-xs rounded-lg flex items-center justify-center gap-1.5 transition-all"
                      title="Substituir por outro arquivo"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Substituir</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-emerald-300 hover:border-emerald-500 hover:bg-emerald-50/40 rounded-2xl p-8 cursor-pointer transition-all space-y-3"
                >
                  <Upload className="w-10 h-10 text-emerald-600 mx-auto" />
                  <div>
                    <span className="font-bold text-sm text-slate-800 block">
                      Clique aqui para selecionar o arquivo PDF do Manual
                    </span>
                    <span className="text-xs text-slate-500 block mt-1">
                      Aceita arquivos .pdf (mantém todas as fotos e cores originais intactas)
                    </span>
                  </div>
                  <button
                    type="button"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm inline-flex items-center gap-2 transition-all"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Localizar PDF no Computador</span>
                  </button>
                </div>
              )}

              <div className="text-xs text-slate-500 bg-slate-100 p-3.5 rounded-xl text-left space-y-1">
                <span className="font-semibold text-slate-700 block">ℹ️ Como funciona a permanência:</span>
                <p>
                  O arquivo é salvo na memória permanente do seu navegador (IndexedDB). Sempre que você ou outro usuário clicar no botão <strong>BAIXAR MANUAL DE EDIÇÃO</strong>, o navegador entregará exatamente o arquivo original idêntico, com todas as fotos ilustrativas, sem nenhuma conversão ou alteração.
                </p>
                <p className="pt-1 text-slate-600">
                  Dica: Para disponibilizar o arquivo para todos os usuários que acessarem o link da web, você também pode salvar o PDF na pasta <code>public/manual-de-edicao.pdf</code> do projeto.
                </p>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'reader' && (
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar de Seções */}
            <aside className="w-64 sm:w-72 bg-slate-50/80 border-r border-slate-200 overflow-y-auto p-3 space-y-1.5 shrink-0 hidden md:block">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1 block">
                TÓPICOS DO MANUAL
              </span>

              {filteredSections.map((sec, idx) => {
                const isActive = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSectionId(sec.id)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-start gap-2.5 ${
                      isActive 
                        ? 'bg-emerald-600 text-white font-medium shadow-sm' 
                        : 'text-slate-700 hover:bg-slate-200/70'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className={`block font-semibold truncate ${isActive ? 'text-white' : 'text-slate-900'}`}>
                        {sec.title}
                      </span>
                      <span className={`block text-[10px] truncate ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                        {sec.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </aside>

            {/* Main Reading Area */}
            <main className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-8 bg-white print:p-0">
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-emerald-950 block">Deseja o documento original com fotos ilustrativas?</span>
                  <span className="text-xs text-emerald-800">
                    {storedPdf 
                      ? 'O arquivo original com todas as ilustrações está guardado e pronto para download.'
                      : 'Você pode guardar o arquivo PDF original idêntico com fotos no menu "Guardar / Substituir PDF".'
                    }
                  </span>
                </div>
                <button
                  onClick={handleDownloadOriginal}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm shrink-0 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Baixar PDF</span>
                </button>
              </div>

              {filteredSections.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Nenhum resultado encontrado para "{searchTerm}".</p>
                </div>
              ) : (
                filteredSections.map((section, sIdx) => {
                  return (
                    <section 
                      key={section.id} 
                      id={`section-${section.id}`}
                      className="pb-8 border-b border-slate-100 last:border-0 scroll-mt-6"
                    >
                      {/* Header */}
                      <div className="space-y-1 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                            {section.category}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">
                            Seção {sIdx + 1} de {filteredSections.length}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                          {section.title}
                        </h3>
                        {section.highlight && (
                          <div className="inline-flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/80 font-medium">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{section.highlight}</span>
                          </div>
                        )}
                      </div>

                      {/* Paragraphs */}
                      <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                        {section.content.map((p, pIdx) => (
                          <p key={pIdx} className="whitespace-pre-line">
                            {p.startsWith('•') || p.startsWith('1.') || p.startsWith('2.') ? (
                              <span className="block pl-2 font-medium text-slate-800">{p}</span>
                            ) : (
                              p
                            )}
                          </p>
                        ))}
                      </div>

                      {/* Steps / Passo a Passo */}
                      {section.steps && section.steps.length > 0 && (
                        <div className="mt-5 space-y-2.5">
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                            <ChevronRight className="w-4 h-4 text-emerald-600" />
                            Passo a Passo Prático
                          </h4>
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {section.steps.map((step, stepIdx) => (
                              <div 
                                key={stepIdx} 
                                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-emerald-50/30 hover:border-emerald-200 transition-colors"
                              >
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                                    {stepIdx + 1}
                                  </span>
                                  <h5 className="text-xs font-bold text-slate-900 truncate">
                                    {step.title}
                                  </h5>
                                </div>
                                <p className="text-xs text-slate-600 pl-7 leading-relaxed">
                                  {step.desc}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Dicas / Tips */}
                      {section.tips && section.tips.length > 0 && (
                        <div className="mt-4 p-3 bg-amber-50/80 border border-amber-200 rounded-xl flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            {section.tips.map((tip, tipIdx) => (
                              <p key={tipIdx} className="text-xs text-amber-900 leading-relaxed">
                                {tip}
                              </p>
                            ))}
                          </div>
                        </div>
                      )}
                    </section>
                  );
                })
              )}
            </main>
          </div>
        )}

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Editor de Acordes para PC • Manual Original de Edição</span>
          <div className="flex items-center gap-2">
            {storedPdf && (
              <button
                onClick={handleDownloadOriginal}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Baixar PDF Original</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-medium rounded-lg transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManualModal;
