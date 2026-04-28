'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Book, Image, Video, Cpu, Mic, Film, Megaphone } from 'lucide-react';

const SECTIONS = {
  OVERVIEW: 'overview',
  IMAGE: 'image',
  VIDEO: 'video',
  LIP_SYNC: 'lip_sync',
  CINEMA: 'cinema',
  MARKETING: 'marketing',
  ADVANCED: 'advanced',
};

const SECTION_CONTENT = {
  [SECTIONS.OVERVIEW]: `# Guia Open Generative AI (PT-BR)

Bem-vindo ao **Open Generative AI**, a alternativa de código aberto, sem censura e irrestrita a plataformas como Higgsfield AI, Freepik AI, Krea AI e Openart AI. Este guia fornece uma visão detalhada sobre como configurar, usar e contribuir para o projeto.

---

## 🚀 O que é o Open Generative AI?

O Open Generative AI é um estúdio completo para geração de imagens, vídeos, cinema e sincronização labial (Lip Sync). Ao contrário de outras plataformas, ele oferece liberdade criativa total:
- **Sem filtros de conteúdo:** Sem rejeições de prompts ou guardrails restritivos.
- **200+ Modelos:** Acesso a modelos de ponta como Flux, Kling, Sora, Wan 2.2 e mais.
- **Auto-hospedado:** Seus dados permanecem na sua máquina.
- **Extensível:** Fácil de adicionar novos modelos ou personalizar a interface.

---

## ✨ Principais Recursos

### 1. Image Studio (Estúdio de Imagem)
- **Texto para Imagem (T2I):** Mais de 50 modelos (Flux, Nano Banana 2, Midjourney, etc.).
- **Imagem para Imagem (I2I):** Mais de 55 modelos para transformação e edição.
- **Entrada Multi-Imagem:** Suporta até 14 imagens de referência em modelos compatíveis.

### 2. Video Studio (Estúdio de Vídeo)
- **Texto para Vídeo (T2V):** Mais de 40 modelos (Kling, Sora, Wan, Runway).
- **Imagem para Vídeo (I2V):** Mais de 60 modelos para animar frames estáticos.

### 3. Lip Sync Studio (Sincronização Labial)
- Anime retratos ou sincronize lábios em vídeos existentes usando arquivos de áudio.
- 9 modelos dedicados, incluindo Infinite Talk e Wan 2.2.

---

## 🤝 Comunidade e Suporte

- **Discord:** [Junte-se à comunidade](https://discord.gg/sqFYv8ugND)
- **Twitter/X:** Siga o criador [@matchaman11](https://x.com/matchaman11)
- **Contribuições:** Pull Requests são bem-vindos via GitHub.

---
*Este guia foi gerado para auxiliar usuários brasileiros a explorar o potencial do Open Generative AI.*`,

  [SECTIONS.IMAGE]: `# 🎨 Tutorial: Image Studio

O **Image Studio** é a ferramenta principal para criação de imagens de alta qualidade. Siga os passos abaixo para gerar sua primeira obra:

1.  **Acesse o Estúdio**: Clique em **Image Studio** no menu superior.
2.  **Escolha o Modelo**: No topo da tela, clique no seletor de modelos para escolher entre 50+ opções (como *Flux*, *Midjourney* ou *Nano Banana*). Cada modelo tem um estilo único.
3.  **Escreva seu Prompt**: No campo de texto central ("What do you want to create?"), descreva detalhadamente a imagem que você imagina.
    - *Dica:* Use adjetivos, estilos de iluminação e referências artísticas para melhores resultados.
4.  **Configure o Formato**: Use os seletores ao lado do prompt para ajustar:
    - **Aspect Ratio**: Escolha entre Quadrado (1:1), Retrato (2:3, 9:16) ou Paisagem (3:2, 16:9).
    - **Quality**: Defina a resolução desejada.
5.  **Gere a Imagem**: Clique no botão circular com a seta (Generate). O progresso será exibido em tempo real.
6.  **Interaja com o Resultado**:
    - **Tela Cheia**: Clique na imagem gerada para ampliá-la.
    - **Download**: Use o botão de download para salvar em seu dispositivo.
    - **Histórico**: Navegue pelas suas criações anteriores usando as setas laterais na imagem principal.

---`,

  [SECTIONS.VIDEO]: `# 🎬 Tutorial: Video Studio

O **Video Studio** permite criar animações e vídeos cinematográficos a partir de texto ou imagens. Siga os passos abaixo:

1.  **Acesse o Estúdio**: Clique em **Video Studio** no menu superior.
2.  **Escolha o Modo**:
    - **Text to Video**: Para gerar um vídeo do zero a partir de uma descrição.
    - **Image to Video**: Para animar uma imagem que você já possui.
3.  **Selecione o Modelo**: No topo, escolha entre modelos poderosos como *Kling*, *Sora*, *Wan 2.2* ou *Runway*.
4.  **Configure o Prompt e Movimento**:
    - No campo de texto, descreva a ação que deseja ver.
    - **Motion Score**: Ajuste a intensidade do movimento (quanto maior, mais dinâmica a cena).
    - **Duration**: Escolha a duração do clipe.
5.  **Upload de Imagem (Se I2V)**: Se estiver animando uma imagem, arraste o arquivo para a área de upload.
6.  **Gere o Vídeo**: Clique no botão **Generate**. Note que a geração de vídeo leva mais tempo que a de imagem.
7.  **Visualize e Baixe**: Dê o play no resultado final e use o ícone de download para salvar.

---`,

  [SECTIONS.LIP_SYNC]: `# 👄 Tutorial: Lip Sync Studio

O **Lip Sync Studio** permite sincronizar o movimento dos lábios de uma imagem ou vídeo com um arquivo de áudio. Siga os passos abaixo:

1.  **Acesse o Estúdio**: Clique em **Lip Sync Studio** no menu superior.
2.  **Escolha o Modelo**: No topo, selecione um modelo como *Infinite Talk*, *Wan 2.2* ou *LivePortrait*.
3.  **Upload de Referência**:
    - **Image/Video**: Arraste uma foto de um rosto ou um vídeo curto para a área de upload.
4.  **Upload de Áudio**: No campo de áudio, faça o upload do arquivo (MP3/WAV) com a voz que deseja sincronizar.
5.  **Configure os Parâmetros**:
    - **Scale**: Ajuste a escala do rosto se necessário.
    - **Expression Scale**: Defina quão expressiva deve ser a animação.
6.  **Gere o Resultado**: Clique em **Generate**.
7.  **Visualize**: Verifique se a sincronia está perfeita e faça o download.

---`,
  [SECTIONS.CINEMA]: `# 🎞️ Tutorial: Cinema Studio
  
O **Cinema Studio** é a ferramenta definitiva para cineastas e fotógrafos que buscam controle total sobre a estética visual. Ele utiliza o modelo **Nano Banana Pro** e simula equipamentos reais de cinema.

1.  **Acesse o Estúdio**: Clique em **Cinema Studio** no menu superior.
2.  **Configure a Câmera (Camera Config)**: Clique no botão **Camera Config** para abrir o painel de controle avançado.
    - **Câmera**: Escolha entre formatos como *70mm Film*, *16mm Film* ou *8K Digital*.
    - **Lente (Lens)**: Selecione o estilo da lente (ex: *Anamorphic* para visual de cinema, *Vintage* para visual retrô).
    - **Distância Focal (Focal Length)**: De 8mm (ultra-wide) a 85mm (retrato/close-up).
    - **Abertura (Aperture)**: Escolha *f/1.4* para fundo desfocado (bokeh) ou *f/11* para foco total.
3.  **Escreva seu Prompt**: Descreva a cena. O Cinema Studio combinará seu texto com as configurações técnicas de câmera para criar um prompt profissional automaticamente.
4.  **Referência de Imagem (Opcional)**: Use o ícone de imagem para fazer upload de uma referência. Isso ativará o modo de edição, permitindo manter a composição ou estilo da imagem original.
5.  **Formato e Resolução**: No menu inferior, ajuste o **Aspect Ratio** (ex: 21:9 para Cinema Scope) e a **Resolução** (até 4K).
6.  **Gere e Explore**:
    - Clique no botão central para gerar.
    - Seus resultados aparecem em uma grade. Clique em qualquer "shot" para ver os parâmetros técnicos usados naquela imagem.
    - **Download**: Salve em alta resolução diretamente da grade.

---`,

  [SECTIONS.MARKETING]: `# 📢 Tutorial: Marketing Studio

O **Marketing Studio** é projetado para criar materiais publicitários, postagens para redes sociais e fotos de produtos profissionais usando IA.

1.  **Acesse o Estúdio**: Clique em **Marketing Studio** no menu superior.
2.  **Escolha o seu Objetivo**:
    - **Product Photo**: Para criar fotos de produtos com fundos profissionais.
    - **Social Media**: Para gerar posts otimizados para Instagram, TikTok ou LinkedIn.
    - **Ad Creative**: Para criar banners e peças publicitárias.
3.  **Selecione o Modelo**: Use modelos especializados em realismo e design, como *Flux Pro* ou *Midjourney*.
4.  **Upload de Produto (Opcional)**: Se estiver criando uma foto de produto, faça o upload da imagem do seu produto com fundo simples. A IA irá integrar o produto em um cenário profissional.
5.  **Descreva a Campanha**: No campo de prompt, descreva o estilo, o público-alvo e a atmosfera da campanha.
    - *Exemplo:* "A luxury watch on a dark marble table with soft golden lighting, high-end commercial photography style."
6.  **Ajuste o Formato**: Escolha o Aspect Ratio ideal para a plataforma alvo (ex: 9:16 para Reels/Stories, 1:1 para Feed).
7.  **Gere e Refine**: Clique em **Generate**. Use as ferramentas de edição se precisar ajustar cores ou iluminação.

---`,

  [SECTIONS.ADVANCED]: `# ⚡ Avançado e Instalação

O aplicativo desktop suporta dois motores de inferência independentes para rodar modelos localmente:

| Motor | Descrição | Melhor Para |
| :--- | :--- | :--- |
| **sd.cpp** | Baseado em C++, roda diretamente no app. Suporta Metal (Mac), CUDA/Vulkan (Win/Linux). | Modelos de imagem (SD 1.5, SDXL, Z-Image). |
| **Wan2GP** | Cliente HTTP para um servidor Wan2GP externo (Python + PyTorch). | Modelos de vídeo (Wan 2.2, Hunyuan) e grandes modelos de imagem (Flux). |

### Como usar o sd.cpp:
1. Vá em **Settings → Local Models**.
2. Instale o motor de inferência **sd.cpp** (um clique).
3. Baixe o modelo desejado.
4. No Image Studio, ative a opção **⚡ Local** ao lado do seletor de modelos.

---

## 🏗️ Arquitetura do Projeto

O projeto é um monorepo estruturado da seguinte forma:
- \`app/\`: Roteamento e layouts principais do Next.js.
- \`packages/studio/\`: Biblioteca compartilhada de componentes React.
- \`electron/\`: Configurações para empacotamento desktop.

---

## 📱 Download do App Desktop

| Plataforma | Link de Download |
| :--- | :--- |
| macOS (Apple Silicon) | [Download .dmg](https://github.com/Anil-matcha/Open-Generative-AI/releases) |
| Windows (x64) | [Download .exe](https://github.com/Anil-matcha/Open-Generative-AI/releases) |
| Linux (deb) | [Ver Releases](https://github.com/Anil-matcha/Open-Generative-AI/releases) |`
};

export default function GuideView() {
  const [activeSection, setActiveSection] = useState(SECTIONS.OVERVIEW);

  const navItems = [
    { id: SECTIONS.OVERVIEW, label: 'Geral', icon: Book },
    { id: SECTIONS.IMAGE, label: 'Image Studio', icon: Image },
    { id: SECTIONS.VIDEO, label: 'Video Studio', icon: Video },
    { id: SECTIONS.LIP_SYNC, label: 'Lip Sync', icon: Mic },
    { id: SECTIONS.CINEMA, label: 'Cinema Studio', icon: Film },
    { id: SECTIONS.MARKETING, label: 'Marketing Studio', icon: Megaphone },
    { id: SECTIONS.ADVANCED, label: 'Avançado', icon: Cpu },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#030303] overflow-hidden">
      {/* Submenu / Tab Bar */}
      <div className="border-b border-white/5 bg-[#080808]/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-1 py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              const isAdvanced = item.id === SECTIONS.ADVANCED;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex items-center justify-center rounded-full text-sm font-medium transition-all shrink-0 ${
                    isAdvanced ? 'w-10 h-10 p-0' : 'px-4 py-2 space-x-2'
                  } ${
                    isActive
                      ? 'bg-[#d9ff00] text-black shadow-[0_0_20px_rgba(217,255,0,0.3)]'
                      : 'text-white/50 hover:text-white hover:bg-white/5'
                  }`}
                  title={isAdvanced ? item.label : undefined}
                >
                  <Icon size={isAdvanced ? 20 : 16} />
                  {!isAdvanced && <span>{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8 md:p-12 lg:p-16 custom-scrollbar">
        <div className="max-w-4xl mx-auto">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => <h1 className="text-5xl font-extrabold mb-10 text-[#d9ff00] tracking-tight">{children}</h1>,
              h2: ({ children }) => <h2 className="text-3xl font-bold mt-16 mb-8 border-b border-white/10 pb-4 text-white tracking-tight">{children}</h2>,
              h3: ({ children }) => <h3 className="text-xl font-bold mt-10 mb-6 text-white/90">{children}</h3>,
              p: ({ children }) => <p className="text-white/70 text-lg leading-relaxed mb-6">{children}</p>,
              ul: ({ children }) => <ul className="list-disc list-outside mb-8 space-y-3 text-white/70 ml-6">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal list-outside mb-8 space-y-3 text-white/70 ml-6">{children}</ol>,
              li: ({ children }) => <li className="pl-2">{children}</li>,
              code: ({ node, className, children, ...props }) => {
                const isBlock = className && className.startsWith('language-');
                return isBlock ? (
                  <div className="bg-[#0a0a0a] rounded-xl p-6 my-8 font-mono text-sm overflow-x-auto border border-white/5 shadow-2xl">
                    <code className="text-[#d9ff00]/90 leading-relaxed">
                      {children}
                    </code>
                  </div>
                ) : (
                  <code className="bg-white/10 px-2 py-0.5 rounded-md font-mono text-sm text-[#d9ff00] border border-white/5">
                    {children}
                  </code>
                );
              },
              table: ({ children }) => (
                <div className="overflow-x-auto my-10 rounded-xl border border-white/5 bg-white/[0.02]">
                  <table className="w-full border-collapse text-sm">{children}</table>
                </div>
              ),
              thead: ({ children }) => <thead className="bg-white/5">{children}</thead>,
              th: ({ children }) => <th className="border-b border-white/10 px-6 py-4 text-left font-bold text-white/90">{children}</th>,
              td: ({ children }) => <td className="border-b border-white/[0.05] px-6 py-4 text-white/60">{children}</td>,
              hr: () => <hr className="border-white/5 my-16" />,
              a: ({ href, children }) => <a href={href} className="text-[#d9ff00] hover:text-[#c4e600] underline underline-offset-4 decoration-[#d9ff00]/30 hover:decoration-[#d9ff00] transition-all" target="_blank" rel="noopener noreferrer">{children}</a>,
              blockquote: ({ children }) => <blockquote className="border-l-4 border-[#d9ff00]/50 pl-6 my-8 italic text-white/60">{children}</blockquote>,
            }}
          >
            {SECTION_CONTENT[activeSection]}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}

