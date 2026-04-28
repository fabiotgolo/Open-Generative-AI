# Guia Open Generative AI (PT-BR)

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

## 🎬 Tutorial: Como usar o Video Studio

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
- `app/`: Roteamento e layouts principais do Next.js.
- `packages/studio/`: Biblioteca compartilhada de componentes React que contém a lógica dos estúdios.
- `electron/`: Configurações para empacotamento desktop.
- `models_dump.json`: Definições de metadados para os 200+ modelos suportados.

---

## 📱 Download do App Desktop

| Plataforma | Link de Download |
| :--- | :--- |
| macOS (Apple Silicon) | [Download .dmg (arm64)](https://github.com/Anil-matcha/Open-Generative-AI/releases) |
| Windows (x64) | [Download .exe](https://github.com/Anil-matcha/Open-Generative-AI/releases) |
| Linux (AppImage/deb) | [Ver Releases](https://github.com/Anil-matcha/Open-Generative-AI/releases) |

*Nota: No macOS, pode ser necessário rodar `xattr -cr "/Applications/Open Generative AI.app"` no terminal se o sistema bloquear a abertura.*

---

## 🤝 Comunidade e Suporte

- **Discord:** [Junte-se à comunidade](https://discord.gg/sqFYv8ugND)
- **Twitter/X:** Siga o criador [@matchaman11](https://x.com/matchaman11)
- **Contribuições:** Pull Requests são bem-vindos via GitHub.

---
*Este guia foi gerado para auxiliar usuários brasileiros a explorar o potencial do Open Generative AI.*
