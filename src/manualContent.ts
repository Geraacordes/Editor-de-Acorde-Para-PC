export interface ManualSection {
  id: string;
  title: string;
  category: string;
  content: string[];
  steps?: { title: string; desc: string; detail?: string }[];
  tips?: string[];
  highlight?: string;
}

export const MANUAL_SECTIONS: ManualSection[] = [
  {
    id: 'apresentacao',
    title: 'Apresentação & Objetivos',
    category: 'Introdução',
    highlight: 'Manual de Edição de Cifras e VídeoAulas',
    content: [
      'Este manual foi desenvolvido para músicos, professores, compositores e editores que produzem materiais didáticos, cifras impressas ou em PDF para celular, e vídeoaulas ou videocifras para YouTube (formato horizontal 16:9) e plataformas de vídeos verticais como TikTok, Instagram Reels e YouTube Shorts (formato vertical 9:16).',
      'Aqui você encontrará orientações práticas passo a passo para: criação e personalização de acordes no Editor de Acordes para PC, remoção de fundo com transparência no Adobe Express, edição e montagem de videocifras no Wondershare Filmora com sincronização de áudio e legendas, e diagramação profissional de cifras no Microsoft Word para visualização perfeita em telas de celular.'
    ],
    tips: [
      'Utilize os projetos pré-configurados do sistema para economizar tempo.',
      'Padronize os tamanhos dos acordes para manter uma estética consistente em toda a sua música.'
    ]
  },
  {
    id: 'nomeando-acordes',
    title: 'Consultando e Nomeando Acordes',
    category: 'Teoria e Dicionário',
    highlight: 'Dúvidas sobre nomes ou posições alternativas',
    content: [
      'Em caso de dúvida sobre a formação, inversão ou digitação de algum acorde, consulte o dicionário online do Cifra Club:',
      'Link de consulta: https://www.cifraclub.com.br/dicionario.acordes',
      'Dica importante: Copie e cole o link diretamente no navegador do seu computador para ter acesso ao recurso completo de digitação de notas no braço do violão.',
      'Com essa ferramenta você pode movimentar os dedos nas cordas e descobrir o mesmo acorde em posições diferentes, facilitando o aprendizado com variações mais fáceis ou timbres mais encorpados para sua música.'
    ],
    tips: [
      'Consulte a playlist de VídeoCifras no YouTube para ver exemplos de acordes com posições alternativas: https://youtube.com/playlist?list=PLIf-yaHgMgG8'
    ]
  },
  {
    id: 'projetos-sistema',
    title: 'Projetos do Sistema: Uso Rápido e Eficiente',
    category: 'Editor de Acordes',
    highlight: 'Agilidade na criação do repertório',
    content: [
      'O Editor de Acordes conta com uma biblioteca de Projetos do Sistema dividida em duas categorias principais:',
      '1. PROJETOS DO SISTEMA SEM PREENCHIMENTO: ideais para impressão, encadernados e documentos de texto (Word/PDF). Economizam tinta e oferecem máxima nitidez no papel.',
      '2. PROJETOS DO SISTEMA COM PREENCHIMENTO: ideais para vídeoaulas, videocifras e redes sociais. O fundo sólido (verde, azul, etc.) permite alto contraste e recorte limpo de fundo transparente.',
      'FLUXO DE TRABALHO SUGERIDO:',
      'Ao escolher um acorde em Projetos do Sistema, faça TODOS os acordes da sua música a partir do mesmo gráfico! Mantenha a mesma estrutura, alterando apenas a posição dos dedos, a indicação de casa, a letra do baixo (B) e as cordas tocadas ou mutadas (O e X).',
      'Salve cada acorde gerado em formato PNG ou JPG (e salve o arquivo de projeto JSON para edições futuras).',
      'Para alterar os dedos: clique sobre um número existente repetidas vezes até zerar (no sexto clique ele apaga), e clique na nova casa desejada.'
    ],
    tips: [
      'Crie uma pasta no seu computador para cada música (ex: "Musica_Porque_Ele_Vive").',
      'Guarde dentro dela todos os arquivos PNG/JPG dos acordes e os arquivos .json dos projetos.'
    ]
  },
  {
    id: 'funcoes-editor',
    title: 'Recursos Principais do Editor de Acordes',
    category: 'Editor de Acordes',
    highlight: 'Controle total da grade e elementos visuais',
    content: [
      'O Editor de Acordes para PC oferece controle minucioso sobre cada componente visual do gráfico:',
      '• Posicionamento do Gráfico: Alterne entre Vertical, Horizontal para Esquerda e Horizontal para Direita com um clique.',
      '• Função Tablatura: Alterne para numeração livre (0 a 9) e ative a opção de pintar cordas ou mudar a cor de um número individual.',
      '• Edição de Letras das Cordas (Base): Personalize as marcações inferiores (X para corda presa/mutada, O para solta, B para o baixo fundamental do acorde).',
      '• Preenchimento da Base: Adiciona fundo circular colorido atrás dos marcadores inferiores.',
      '• Girar Gráfico e Nome: Rotaciona a estrutura do diagrama em 90°, 180° ou 270° sem perder a legibilidade dos textos.',
      '• Pestana e Capotraste: Ajuste a casa, corda inicial e final, espessura e cor da pestana, ou ative o capotraste com nome identificador.',
      '• Setas Indicativas: Adicione setas no gráfico para indicar dedilhados, batidas rítmicas ou digitações especiais.',
      '• Ajuste de Proximidade: Regule milimetricamente a distância do nome do acorde, dos números de casa e do rodapé em relação à grade.',
      '• Botão Limpar: Restaura as configurações para o padrão limpo.'
    ]
  },
  {
    id: 'adobe-express',
    title: 'Como Tornar Acordes Transparentes no Adobe Express',
    category: 'VídeoCifras & Redes Sociais',
    highlight: 'Passo a passo com Acorde Base Anti-Tremor',
    content: [
      'Para aplicar os acordes sobre vídeos no YouTube Shorts, TikTok ou Instagram, é recomendável remover o fundo sólido e deixá-los transparentes.',
      'Aplicativo recomendado: Adobe Express (disponível para Android, iOS e Navegador no PC).',
      'Requisito sugerido: Dispositivo com no mínimo 8 GB de memória RAM para edição fluida.',
      'A função manual de remoção de fundo é gratuita e não exige assinatura de plano pago.'
    ],
    steps: [
      { title: 'Passo 1: Preparação das Imagens', desc: 'Salve todos os acordes da música em JPG com fundo verde sólido e coloque-os em uma pasta dedicada (ou no Google Drive).' },
      { title: 'Passo 2: Início no Adobe Express', desc: 'Abra o Adobe Express e clique no botão "+" central para iniciar um novo projeto.' },
      { title: 'Passo 3: Carregar Mídia de Fundo', desc: 'Selecione "Carregar mídia" e adicione a imagem ou paisagem que será o fundo do seu vídeo.' },
      { title: 'Passo 4: Acessar Ícone de Câmera', desc: 'Após a foto de fundo ser inserida, clique no "X" inferior esquerdo para exibir as ferramentas e clique no ícone da câmera (Carregar).' },
      { title: 'Passo 5: Inserir o Acorde', desc: 'Selecione a foto do primeiro acorde salvo em JPG para sobrepor à foto de fundo.' },
      { title: 'Passo 6: Remover Fundo', desc: 'Com o acorde selecionado, clique na ferramenta "Remover Fundo" para transformar o fundo verde em transparente.' },
      { title: 'Passo 7: Fixar o Acorde Base', desc: 'Rotacione o acorde 90° para a posição horizontal e posicione-o no local ideal do vídeo. Este acorde servirá de base para evitar tremores e desalinhamento.' },
      { title: 'Passo 8: Sobrepor os Próximos Acordes', desc: 'Carregue o próximo acorde da música por cima do acorde base, ajustando exatamente ao mesmo tamanho e posição.' },
      { title: 'Passo 9: Excluir a Base Provisória', desc: 'Com o novo acorde alinhado, clique sobre o acorde base e use o ícone da Lixeira para apagá-lo.' },
      { title: 'Passo 10: Baixar Imagem Pronta', desc: 'Clique no botão de download superior para salvar o frame em alta resolução.' },
      { title: 'Passo 11: Escolher Formato', desc: 'Selecione o formato PNG (ideal para manter a transparência) ou JPG e conclua o download.' },
      { title: 'Passo 12: Restaurar a Base com Desfazer', desc: 'Clique na seta de "Desfazer" para trazer o acorde base de volta e repita o processo para os demais acordes da música.' }
    ]
  },
  {
    id: 'filmora-video',
    title: 'Edição de VídeoAulas e VídeoCifras no Wondershare Filmora',
    category: 'Edição de Vídeo',
    highlight: 'Sincronia de áudio, cortes e legendas',
    content: [
      'O Wondershare Filmora é uma excelente ferramenta para montar vídeoaulas de violão e videocifras dinâmicas para PC (Windows 11 de 64 bits ou superior).',
      'DICA DE LICENÇA: O plano perpétuo (vitalício) permite realizar edições completas e exportações offline sem marca d’água, sendo a opção de melhor custo-benefício para músicos.'
    ],
    steps: [
      { title: 'Passo 1: Importação de Mídias', desc: 'Em "Mídia > Importar", selecione a pasta contendo os acordes prontos, o vídeo gravado e o arquivo de áudio MP3.' },
      { title: 'Passo 2: Configuração da Proporção', desc: 'Escolha a proporção do vídeo: 9:16 (Vertical) para Shorts, TikTok e Reels; ou 16:9 (Horizontal) para aulas tradicionais no YouTube.' },
      { title: 'Passo 3: Sincronização e Cortes', desc: 'Arraste a faixa de áudio e vídeo para a timeline. Posicione a cabeça de reprodução no início de cada compasso musical e utilize a ferramenta da tesoura para cortar o acorde no tempo correto.' },
      { title: 'Passo 4: Inserção de Legenda Manual', desc: 'Acesse "Títulos > Texto Simples", arraste para a timeline acima do vídeo e dê clique duplo para digitar a letra da música.' },
      { title: 'Passo 5: Formatação de Fonte', desc: 'Para ótima legibilidade em telas de celular, utilize a fonte "Franklin Gothic Heavy" com tamanho 40 e cor de alto contraste (ex: verde limão ou amarelo ouro).' },
      { title: 'Passo 6: Salvar Predefinição de Legenda', desc: 'Em "Edições Avançadas", clique em "Salvar como Personalizado" para reutilizar o estilo de texto em todas as frases da canção.' },
      { title: 'Passo 7: Exportação e Compactação', desc: 'Ao concluir as edições, clique em "Exportar". Ative a opção "Compactação Avançada" para reduzir arquivos de 250 MB para cerca de 15 MB mantendo alta definição!' }
    ]
  },
  {
    id: 'cifras-word',
    title: 'Formatando Cifras no Microsoft Word para PDF de Celular',
    category: 'Documentos e Impressão',
    highlight: 'Leitura perfeita no smartphone sem quebras',
    content: [
      'Para criar cifras que sejam lidas confortavelmente no celular sem necessidade de zoom ou quebras de linha indesejadas, configure o Microsoft Word com os seguintes parâmetros testados e aprovados:'
    ],
    steps: [
      { title: '1. Recuo e Margens de Página', desc: 'Em "Layout da Página", ajuste o Recuo à Esquerda e à Direita para 2,5 cm em ambos os lados.' },
      { title: '2. Ajuste do Rodapé', desc: 'Dê clique duplo no rodapé inferior, defina o visor numérico "Rodapé Abaixo" para 0,3 cm e feche o cabeçalho.' },
      { title: '3. Margem Superior (Cabeçalho)', desc: 'Na régua lateral esquerda, puxe o limite superior deixando uma margem de aproximadamente 5 mm de aba superior.' },
      { title: '4. Tamanho de Fonte Ideal para Celular', desc: 'Para a letra da cifra, utilize tamanho 36 (ou tamanho 28 ao usar a fonte Impact com itálico).' },
      { title: '5. Melhores Fontes Compactas', desc: 'Utilize fontes condensadas de alta legibilidade: Agency FB (com Negrito), Times New Roman (sem Negrito) ou Cambria (com Negrito).' },
      { title: '6. Inserção dos Diagramas de Acordes', desc: 'Copie a imagem do acorde gerado (Ctrl+C) e cole no documento (Ctrl+V). Em "Formatar > Cortar", ajuste a altura e largura para o tamanho exato da linha.' },
      { title: '7. Salvando em PDF Otimizado', desc: 'Vá em "Arquivo > Salvar Como > Tipo: PDF". Em "Opções", mantenha marcadas as propriedades de documento para acessibilidade e salve o arquivo final.' }
    ]
  },
  {
    id: 'afinacao-ouvido',
    title: 'Afinação de Ouvido na 5ª Casa',
    category: 'Dicas Práticas de Violão',
    highlight: 'Método tradicional sem afinador eletrônico',
    content: [
      'Caso esteja em um local sem afinador digital nem acesso ao celular, utilize o método tradicional de afinação por comparação de harmônicos na 5ª casa:',
      '1. Estique a 1ª corda (Mizinha) até uma altura sonora agradável e estável.',
      '2. Pressione a 2ª corda (Si) na 5ª casa: o som produzido deve soar exatamente na mesma altura da 1ª corda solta.',
      '3. Pressione a 3ª corda (Sol) na 4ª CASA (atenção: é a única afinada na 4ª casa): o som deve ser igual ao da 2ª corda solta.',
      '4. Pressione a 4ª corda (Ré) na 5ª casa: deve soar igual à 3ª corda solta.',
      '5. Pressione a 5ª corda (Lá) na 5ª casa: deve soar igual à 4ª corda solta.',
      '6. Pressione a 6ª corda (Mizão) na 5ª casa: deve soar igual à 5ª corda solta.',
      'Obs.: Vá esticando gradualmente para evitar rompimento das cordas e treinar seu ouvido musical.'
    ]
  },
  {
    id: 'cifra-exemplo',
    title: 'Cifra de Exemplo Prático: "Porque Ele Vive"',
    category: 'Exemplo Aplicado',
    highlight: 'Harpa Cristã com Diagramas Completos',
    content: [
      'Exemplo de estrutura de acordes aplicada no manual para estudo:',
      '• INTRODUÇÃO: C9 | Gm7 | C7(9) | F7M | G#9/Bb | C9 | Am | A#7M | G7(9)4 | G7(b9)',
      '• PRIMEIRA PARTE:',
      '  DEUS ENVIOU SEU FILHO AMADO | C9 | Gm7 | C7(9) | F7M',
      '  PARA MORRER EM MEU LUGAR | G#9/Bb | C9 | Am | A#7M',
      '  NA CRUZ SOFREU, POR MEUS PECADOS | C9 | Gm7 | C7(9) | F7M',
      '  MAS RESSURGIU E VIVO COM O PAI ESTÁ | F#° | C9 | G7(9)4 | C9',
      '• REFRÃO:',
      '  PORQUE ELE VIVE, POSSO CRER NO AMANHÃ | C9 | Gm7 | C7(9) | F7M',
      '  PORQUE ELE VIVE, TEMOR NÃO HÁ | F#° | C9 | Am | A#7M',
      '  MAS EU BEM SEI, EU SEI QUE A MINHA VIDA ESTÁ NAS MÃOS | G7(9)4 | G7(b9) | C9 | Gm7',
      '  DE MEU JESUS QUE VIVO ESTÁ | C7(9) | F7M | F#° | C9 | G7(9)4 | G7(b9) | C9 | G7(9)4',
      '• SEGUNDA PARTE:',
      '  E QUANDO ENFIM, CHEGAR A HORA | C9 | Gm7 | C7(9) | F7M | F#°',
      '  EM QUE A MORTE ENFRENTAREI, SEM MEDO ENTÃO TEREI | C9 | Am | A#7M',
      '  VITÓRIA VEREI NA GLÓRIA, AO MEU JESUS QUE VIVO ESTÁ | G7(9)4 | G7(b9) | C9 | Gm7 | C7(9)'
    ],
    tips: [
      'Você pode salvar cada um desses acordes na aba Projetos do Sistema e montar a cifra completa no Word ou em suas vídeoaulas!'
    ]
  }
];
