'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const GUIDE_CONTENT = `# Guia Open Generative AI (PT-BR)

Bem-vindo ao **Open Generative AI**, a alternativa de código aberto, sem censura e irrestrita a plataformas como Higgsfield AI, Freepik AI, Krea AI e Openart AI. Este guia fornece uma visão detalhada sobre como configurar, usar e contribuir para o projeto.

---

## 🚀 O que é o Open Generative AI?

O Open Generative AI é um estúdio completo para geração de imagens, vídeos, cinema e sincronização labial (Lip Sync). Ao contrário de outras plataformas, ele oferece liberdade criativa total:
- **Sem filtros de conteúdo:** Sem rejeições de prompts ou guardrails restritivos.
- **200+ Modelos:** Acesso a modelos de ponta como Flux, Kling, Sora, Wan 2.2 e mais.
- **Auto-hospedado:** Seus dados permanecem na sua máquina.
- **Extensível:** Fácil de adicionar novos modelos ou personalizar a interface.

---

## 🎨 Tutorial: Como usar o Image Studio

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

### 4. Cinema Studio
- Controles de câmera profissional (Lentes, Distância Focal, Abertura) para resultados cinematográficos fotorrealistas.

### 5. Workflow Studio
- Crie pipelines de IA multi-etapas visualmente com um editor de nós (node-based editor).

---

## ⚡ Inferência Local (App Desktop)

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

O projeto é um monorepo **Next.js** estruturado da seguinte forma:
- \`app/\`: Roteamento e layouts principais do Next.js.
- \`packages/studio/\`: Biblioteca compartilhada de componentes React que contém a lógica dos estúdios.
- \`electron/\`: Configurações para empacotamento desktop.
- \`models_dump.json\`: Definições de metadados para os 200+ modelos suportados.

---

## 📱 Download do App Desktop

| Plataforma | Link de Download |
| :--- | :--- |
| macOS (Apple Silicon) | [Download .dmg (arm64)](https://github.com/Anil-matcha/Open-Generative-AI/releases) |
| Windows (x64) | [Download .exe](https://github.com/Anil-matcha/Open-Generative-AI/releases) |
| Linux (AppImage/deb) | [Ver Releases](https://github.com/Anil-matcha/Open-Generative-AI/releases) |

*Nota: No macOS, pode ser necessário rodar \`xattr -cr "/Applications/Open Generative AI.app"\` no terminal se o sistema bloquear a abertura.*

---

## 🤝 Comunidade e Suporte

- **Discord:** [Junte-se à comunidade](https://discord.gg/sqFYv8ugND)
- **Twitter/X:** Siga o criador [@matchaman11](https://x.com/matchaman11)
- **Contribuições:** Pull Requests são bem-vindos via GitHub.

---
*Este guia foi gerado para auxiliar usuários brasileiros a explorar o potencial do Open Generative AI.*`;

export default function GuideView() {
  return (
    <div className="flex-1 overflow-y-auto bg-[#030303] p-8 md:p-12 lg:p-16 custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({node, ...props}) => <h1 className="text-5xl font-extrabold mb-10 text-[#d9ff00] tracking-tight" {...props} />,
            h2: ({node, ...props}) => <h2 className="text-3xl font-bold mt-16 mb-8 border-b border-white/10 pb-4 text-white tracking-tight" {...props} />,
            h3: ({node, ...props}) => <h3 className="text-xl font-bold mt-10 mb-6 text-white/90" {...props} />,
            p: ({node, ...props}) => <p className="text-white/70 text-lg leading-relaxed mb-6" {...props} />,
            ul: ({node, ...props}) => <ul className="list-disc list-outside mb-8 space-y-3 text-white/70 ml-6" {...props} />,
            ol: ({node, ...props}) => <ol className="list-decimal list-outside mb-8 space-y-3 text-white/70 ml-6" {...props} />,
            li: ({node, ...props}) => <li className="pl-2" {...props} />,
            code: ({node, inline, className, children, ...props}) => {
              const match = /language-(\w+)/.exec(className || '');
              return !inline ? (
                <div className="bg-[#0a0a0a] rounded-xl p-6 my-8 font-mono text-sm overflow-x-auto border border-white/5 shadow-2xl">
                  <code className="text-[#d9ff00]/90 leading-relaxed" {...props}>
                    {children}
                  </code>
                </div>
              ) : (
                <code className="bg-white/10 px-2 py-0.5 rounded-md font-mono text-sm text-[#d9ff00] border border-white/5" {...props}>
                  {children}
                </code>
              );
            },
            table: ({node, ...props}) => (
              <div className="overflow-x-auto my-10 rounded-xl border border-white/5 bg-white/[0.02]">
                <table className="w-full border-collapse text-sm" {...props} />
              </div>
            ),
            thead: ({node, ...props}) => <thead className="bg-white/5" {...props} />,
            th: ({node, ...props}) => <th className="border-b border-white/10 px-6 py-4 text-left font-bold text-white/90" {...props} />,
            td: ({node, ...props}) => <td className="border-b border-white/[0.05] px-6 py-4 text-white/60" {...props} />,
            hr: ({node, ...props}) => <hr className="border-white/5 my-16" {...props} />,
            a: ({node, ...props}) => <a className="text-[#d9ff00] hover:text-[#c4e600] underline underline-offset-4 decoration-[#d9ff00]/30 hover:decoration-[#d9ff00] transition-all" {...props} />,
            blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-[#d9ff00]/50 pl-6 my-8 italic text-white/60" {...props} />,
          }}
        >
          {GUIDE_CONTENT}
        </ReactMarkdown>
      </div>
    </div>
  );
}
