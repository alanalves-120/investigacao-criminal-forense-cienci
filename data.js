// ============================================================
// ARQUIVO DE DADOS — INVESTIGAÇÃO CRIMINAL FEIRA CIENTÍFICA
// Edite os textos e imagens aqui sem precisar mexer no HTML
// ============================================================

const GRUPOS = [
  {
    id: "grupo1",
    codigo: "ARQUIVO-001",
    dupla: "ALANA & LAURA",
    tema: "Introdução à Investigação Criminal",
    tipo: "FICHA POLICIAL",
    cor: "#c0392b",
    foto: "assets/alana-laura.jpg", // ← substitua pela foto real da dupla
    intro: "Como a ciência transforma suspeitas em verdades comprováveis.",
    conteudo: `
      <p>Antes de começar, deixa eu perguntar uma coisa: quem aqui gosta de séries de investigação, documentários criminais ou podcasts de crimes reais? Muita gente gosta porque tenta entender o que aconteceu, ligar pistas e descobrir quem está por trás do caso.</p>
      <p>Mas na vida real, uma investigação criminal não funciona como nas séries. Os casos não são resolvidos em poucos minutos, e os investigadores não trabalham apenas com suspeitas. Tudo precisa ser analisado através de evidências, padrões e métodos científicos.</p>
      <p>É justamente aí que entra a <strong>ciência forense</strong>.</p>
      <p>A ciência forense utiliza áreas como biologia, química, medicina, tecnologia e psicologia para analisar vestígios e reconstruir acontecimentos dentro de uma investigação criminal.</p>
      <p>E diferente do que muita gente imagina, os casos não começam encontrando o culpado. Eles começam com perguntas.</p>
      <ul>
        <li>O que aconteceu?</li>
        <li>Como aconteceu?</li>
        <li>Quem esteve naquele local?</li>
        <li>O que as evidências revelam?</li>
        <li>E principalmente: o que pode ser comprovado cientificamente?</li>
      </ul>
      <p>A partir dessas perguntas, começa o processo investigativo. Cada resposta depende de análises rigorosas, metodologia científica e colaboração entre diferentes especialistas.</p>
      <p><em>[Adicione aqui o restante do conteúdo completo da dupla]</em></p>
    `
  },
  {
    id: "grupo2",
    codigo: "ARQUIVO-002",
    dupla: "GABY & BIA",
    tema: "Perícia Biológica e DNA",
    tipo: "RELATÓRIO DE DNA",
    cor: "#27ae60",
    foto: "assets/gaby-bia.jpg", // ← substitua pela foto real da dupla
    intro: "Como o código genético revela a verdade que os olhos não veem.",
    conteudo: `
      <p><em>[Insira aqui o conteúdo completo da dupla Gaby e Bia sobre Perícia Biológica e DNA]</em></p>
      <p>A análise de DNA é uma das ferramentas mais poderosas da ciência forense moderna. Através de amostras biológicas deixadas na cena do crime — sangue, cabelo, saliva, tecido — é possível identificar com precisão quem esteve no local.</p>
      <p>O perfil genético de cada pessoa é único, como uma impressão digital molecular. Isso torna o DNA uma evidência quase irrefutável nos tribunais.</p>
    `
  },
  {
    id: "grupo3",
    codigo: "ARQUIVO-003",
    dupla: "JULIA & RAFA",
    tema: "Impressões Digitais e Evidências Físicas",
    tipo: "LAUDO PERICIAL",
    cor: "#2980b9",
    foto: "assets/julia-rafa.jpg", // ← substitua pela foto real da dupla
    intro: "As marcas que cada pessoa deixa — e que nunca mentem.",
    conteudo: `
      <p><em>[Insira aqui o conteúdo completo da dupla Julia e Rafa sobre Impressões Digitais e Evidências Físicas]</em></p>
      <p>Desde 1892, as impressões digitais são utilizadas como método de identificação criminal. Cada ser humano possui um padrão único de cristas e sulcos nas pontas dos dedos, e esse padrão não muda ao longo da vida.</p>
      <p>A datiloscopia — ciência que estuda as impressões digitais — pode classificar padrões em três tipos principais: arcos, presilhas e verticilos.</p>
    `
  },
  {
    id: "grupo4",
    codigo: "ARQUIVO-004",
    dupla: "KETH & LUAN",
    tema: "Psicologia Criminal e Tecnologia Forense",
    tipo: "PERFIL PSICOLÓGICO",
    cor: "#8e44ad",
    foto: "assets/keth-luan.jpg", // ← substitua pela foto real da dupla
    intro: "Entendendo a mente criminosa através da ciência e da tecnologia.",
    conteudo: `
      <p><em>[Insira aqui o conteúdo completo da dupla Keth e Luan sobre Psicologia Criminal e Tecnologia Forense]</em></p>
      <p>A psicologia criminal investiga os processos mentais, emocionais e comportamentais que levam indivíduos à prática criminosa. Não se trata de justificar crimes, mas de compreendê-los para preveni-los.</p>
      <p>Combinada com tecnologias modernas como reconhecimento facial, análise de padrões e inteligência artificial, a psicologia forense tornou-se uma ferramenta fundamental nas investigações contemporâneas.</p>
    `
  },
  {
    id: "grupo5",
    codigo: "ARQUIVO-005",
    dupla: "SOFIA & EMILI",
    tema: "Identificação Forense",
    tipo: "ARQUIVO DE IDENTIFICAÇÃO",
    cor: "#e67e22",
    foto: "assets/sofia-emili.jpg", // ← substitua pela foto real da dupla
    intro: "Reconstruindo identidades a partir do que a ciência preserva.",
    conteudo: `
      <p><em>[Insira aqui o conteúdo completo da dupla Sofia e Emili sobre Identificação Forense]</em></p>
      <p>A identificação forense envolve técnicas para determinar a identidade de indivíduos — vivos ou mortos — a partir de evidências físicas, biológicas e documentais.</p>
      <p>Isso inclui análise de estrutura óssea, reconstrução facial, comparação dentária, análise de tatuagens e marcas corporais, entre outros métodos.</p>
    `
  },
  {
    id: "grupo6",
    codigo: "ARQUIVO-006",
    dupla: "NAY & JHULI",
    tema: "Reconstrução do Caso e Interação com o Público",
    tipo: "RELATÓRIO FINAL",
    cor: "#e74c3c",
    foto: "assets/nay-jhuli.jpg", // ← substitua pela foto real da dupla
    intro: "Unindo todas as evidências para reconstruir a verdade.",
    conteudo: `
      <p><em>[Insira aqui o conteúdo completo da dupla Nay e Jhuli sobre Reconstrução do Caso e Interação com o Público]</em></p>
      <p>A fase final de uma investigação criminal envolve a síntese de todas as evidências coletadas. É o momento em que peritos, investigadores e psicólogos reúnem seus laudos para construir uma narrativa coerente e cientificamente embasada.</p>
      <p>A reconstrução do caso permite apresentar ao júri uma visão clara e cronológica dos acontecimentos, sustentada por provas materiais e análises técnicas.</p>
    `
  }
];
