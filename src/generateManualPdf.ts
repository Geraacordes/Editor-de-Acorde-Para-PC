import { jsPDF } from 'jspdf';
import { MANUAL_SECTIONS } from './manualContent';

export function generateManualPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  // --- PÁGINA 1: CAPA ---
  // Fundo temático elegante
  doc.setFillColor(16, 140, 70); // Verde temático
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Detalhe decorativo
  doc.setFillColor(11, 105, 52);
  doc.rect(0, 0, pageWidth, 28, 'F');
  doc.rect(0, pageHeight - 22, pageWidth, 22, 'F');

  // Título da Capa
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text('MANUAL DE EDIÇÃO DE', pageWidth / 2, 60, { align: 'center' });
  doc.setFontSize(26);
  doc.text('CIFRAS E VÍDEOAULAS', pageWidth / 2, 72, { align: 'center' });

  // Subtítulo
  doc.setFontSize(14);
  doc.setFont('helvetica', 'normal');
  doc.text('EDITOR DE ACORDES PARA PC', pageWidth / 2, 90, { align: 'center' });

  // Linha divisória
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.8);
  doc.line(margin + 20, 100, pageWidth - margin - 20, 100);

  // Bloco de descrição central
  doc.setFontSize(11);
  const introBlock = [
    'UM CONHECIMENTO PRÁTICO PARA MÚSICOS E CRIADORES DE CONTEÚDO QUE FAZEM:',
    '',
    '• Edição de VídeoAulas e VídeoCifras Verticais (TikTok, Shorts, Reels)',
    '• Produção de Vídeos Horizontais em Alta Resolução para YouTube',
    '• Diagramação Profissional de Cifras no Microsoft Word para Telas de Celular',
    '• Remoção de Fundo e Transparência de Acordes com Adobe Express',
    '• Montagem, Cortes e Sincronização Dinâmica no Wondershare Filmora',
    '• Criação e Personalização Completa no Editor de Acordes para PC'
  ];
  let introY = 120;
  introBlock.forEach(line => {
    doc.text(line, pageWidth / 2, introY, { align: 'center' });
    introY += 7;
  });

  // Rodapé da capa
  doc.setFontSize(10);
  doc.text('Versão Oficial • Editor de Acordes para PC', pageWidth / 2, pageHeight - 12, { align: 'center' });

  // --- PÁGINAS DE CONTEÚDO ---
  let currentY = margin + 15;

  const addNewPage = () => {
    doc.addPage();
    currentY = margin + 15;
  };

  const checkPageBreak = (neededHeight: number) => {
    if (currentY + neededHeight > pageHeight - margin - 12) {
      addNewPage();
      return true;
    }
    return false;
  };

  // Começar nova página após a capa
  addNewPage();

  MANUAL_SECTIONS.forEach((section, sIndex) => {
    // Título da Seção
    checkPageBreak(30);

    // Faixa da Categoria
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(16, 140, 70);
    doc.text(section.category.toUpperCase(), margin, currentY);
    currentY += 5;

    // Título Principal da Seção
    doc.setFontSize(15);
    doc.setTextColor(20, 24, 33);
    doc.text(`${sIndex + 1}. ${section.title}`, margin, currentY);
    currentY += 4;

    // Linha divisória fina
    doc.setDrawColor(220, 225, 230);
    doc.setLineWidth(0.4);
    doc.line(margin, currentY, pageWidth - margin, currentY);
    currentY += 6;

    // Destaque (se houver)
    if (section.highlight) {
      checkPageBreak(12);
      doc.setFillColor(240, 253, 244);
      doc.setDrawColor(134, 239, 172);
      doc.setLineWidth(0.3);
      doc.roundedRect(margin, currentY, contentWidth, 8, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(22, 101, 52);
      doc.text(`★ ${section.highlight}`, margin + 3, currentY + 5.5);
      currentY += 12;
    }

    // Parágrafos de Conteúdo
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(51, 65, 85);

    section.content.forEach(paragraph => {
      const splitLines = doc.splitTextToSize(paragraph, contentWidth);
      const textHeight = splitLines.length * 5;
      checkPageBreak(textHeight + 4);
      doc.text(splitLines, margin, currentY);
      currentY += textHeight + 3;
    });

    // Passos (Steps) se houver
    if (section.steps && section.steps.length > 0) {
      currentY += 2;
      section.steps.forEach((step, idx) => {
        checkPageBreak(16);
        // Indicador do passo
        doc.setFillColor(16, 140, 70);
        doc.circle(margin + 3, currentY - 1, 3, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.text(`${idx + 1}`, margin + 3, currentY, { align: 'center' });

        // Título do passo
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(step.title, margin + 8, currentY);
        currentY += 5;

        // Descrição do passo
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(71, 85, 105);
        const descLines = doc.splitTextToSize(step.desc, contentWidth - 8);
        const descHeight = descLines.length * 4.5;
        checkPageBreak(descHeight + 3);
        doc.text(descLines, margin + 8, currentY);
        currentY += descHeight + 4;
      });
    }

    // Dicas (Tips) se houver
    if (section.tips && section.tips.length > 0) {
      currentY += 2;
      section.tips.forEach(tip => {
        const tipLines = doc.splitTextToSize(`Dica: ${tip}`, contentWidth - 8);
        const tipHeight = tipLines.length * 4.5 + 6;
        checkPageBreak(tipHeight + 4);

        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.3);
        doc.roundedRect(margin, currentY, contentWidth, tipHeight, 2, 2, 'FD');

        doc.setFont('helvetica', 'italic');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        doc.text(tipLines, margin + 4, currentY + 5);
        currentY += tipHeight + 4;
      });
    }

    currentY += 8; // Espaço entre seções
  });

  // Adicionar Cabeçalhos e Rodapés em todas as páginas após a capa
  const totalPages = doc.getNumberOfPages();
  for (let i = 2; i <= totalPages; i++) {
    doc.setPage(i);

    // Cabeçalho da página
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text('EDITOR DE ACORDES PARA PC • MANUAL PRÁTICO DE EDIÇÃO', margin, 10);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(margin, 12, pageWidth - margin, 12);

    // Rodapé da página
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);
    doc.text('Manual de Edição de Cifras e VídeoAulas', margin, pageHeight - 8);
    doc.text(`Página ${i} de ${totalPages}`, pageWidth - margin, pageHeight - 8, { align: 'right' });
  }

  // Baixar o arquivo PDF
  doc.save('Manual-de-Edicao-Editor-de-Acordes-PC.pdf');
}
