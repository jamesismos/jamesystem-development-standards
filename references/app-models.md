# Identidade e Modelos de Aplicativo (App Models)

Este documento define a identidade de engenharia, stack e padrões arquiteturais recomendados para o desenvolvimento de aplicativos na **JAMESYSTEM**.

O objetivo é manter diretrizes que maximizem a reutilização de código da stack web padrão, garantam altos níveis de segurança e resiliência, e preparem os produtos para o **Inverno dos Tokens** (reduzindo o custo de manutenção futura ao usar modelos de IA menores e mais baratos).

---

## 1. O Modelo Desktop (Tauri)

[Tauri](https://tauri.app/) é o padrão oficial da JAMESYSTEM para aplicações desktop. Substitui o Electron, eliminando o inchaço de memória RAM e pacotes de distribuição gigantescos.

### Arquitetura Tauri
- **Frontend**: Utiliza a mesma stack web padrão da JAMESYSTEM (Next.js, React, TailwindCSS, TypeScript) renderizada pelo Webview nativo do sistema operacional (WebKit no macOS, WebView2 no Windows e WebKitGTK no Linux).
- **Backend (Core)**: Desenvolvido em **Rust**. Gerencia o ciclo de vida da janela, interage diretamente com o sistema operacional e executa tarefas de alta performance de maneira segura.
- **Comunicação IPC (Inter-Process Communication)**: O frontend se comunica com o backend Rust por meio de comandos seguros e tipados (`invoke`).

### Por que Tauri?
1. **Consumo de Recursos Mínimo**: Enquanto um app Electron básico consome mais de 120MB de RAM ocioso, um app Tauri consome cerca de 15MB a 30MB de RAM.
2. **Segurança Avançada por Isolamento**: Tauri isola o frontend do sistema de arquivos e APIs do sistema operacional por padrão. O acesso só é permitido por comandos Rust explícitos e auditáveis.
3. **Binários Leves**: O tamanho do executável gerado é de apenas alguns megabytes (frequentemente < 5MB em formato comprimido), facilitando atualizações rápidas.

---

## 2. O Modelo Celular (React Native + Expo)

[Expo](https://expo.dev/) sobre [React Native](https://reactnative.dev/) é o padrão oficial para aplicações móveis nativas (iOS e Android), mantendo consistência de linguagem com TypeScript e React.

### Arquitetura Mobile
- **Core**: React Native compila componentes de interface JavaScript em elementos nativos de UI de cada sistema operacional (Views nativas do Android/iOS), garantindo a performance de um app nativo e a velocidade de desenvolvimento do React.
- **Expo Framework**: Gerencia as dependências nativas (Android Studio/Xcode), builds locais e distribuição, simplificando o ecossistema.
- **Navegação**: O padrão é o **Expo Router** (baseado em arquivos, idêntico ao App Router do Next.js).

### Por que React Native + Expo?
1. **Reuso de Lógica e Modelagem**: Compartilhamento direto de arquivos de tipos TypeScript (`.d.ts`), lógicas de formatação (como a normalização de CPF/CNPJ ou o dicionário de segmentos do `business-language.ts`) e chamadas de API com o frontend do Next.js.
2. **Inicialização Simplificada**: Expo elimina a necessidade imediata de abrir o Xcode ou Android Studio para o desenvolvimento diário, rodando em simuladores ou celulares reais através do app Expo Go.
3. **OTA Updates (Over-The-Air)**: Permite enviar correções de bugs urgentes diretamente aos celulares dos usuários sem passar pelo processo de revisão longo das lojas (App Store / Play Store) em casos críticos.

---

## 3. O Modelo Híbrido (Next.js PWA + Capacitor)

[Capacitor](https://capacitorjs.com/) sobre [Next.js](https://nextjs.org/) (PWA) é o padrão oficial para aplicativos híbridos rápidos que nascem na web e precisam ser empacotados para lojas de aplicativos com o menor overhead de desenvolvimento.

### Arquitetura Híbrida
- **Core Web (Next.js)**: O aplicativo roda como uma aplicação web moderna com recursos Progressive Web App (PWA) ativados (Service Workers, Manifesto, cache offline aggressively).
- **Capacitor Bridge**: Uma ponte JavaScript-to-Native leve. Permite expor APIs nativas do celular (câmera, geolocalização, contatos) para a aplicação web Next.js por meio de plugins comuns.
- **Build Estático (SSG)**: O Next.js é exportado como conteúdo estático (`output: 'export'`) e injetado diretamente no container nativo do Capacitor para rodar localmente no dispositivo.

### Por que Next.js + Capacitor?
1. **Uma Única Base de Código**: Ideal para MVPs que exigem presença imediata em Web, Android e iOS.
2. **Instalação Local Offline**: Graças ao Service Worker e empacotamento estático, o app híbrido pode carregar instantaneamente, mesmo sem conexão ativa de rede.

---

## 4. A Base: Padrões de Segurança

Qualquer que seja o modelo de aplicativo escolhido (Desktop, Mobile ou Híbrido), as diretrizes de segurança descritas abaixo são **mandatórias** e devem ser validadas antes do envio a produção.

### 4.1 Criptografia em Repouso (Armazenamento Local)
Nunca salve dados confidenciais (tokens JWT de login, chaves de API, senhas, chaves privadas) em armazenamento de texto simples como `localStorage` (Web), `localStorage` persistido por Webviews (Tauri/Capacitor) ou `AsyncStorage` (React Native).

- **No Mobile (React Native + Expo)**: Utilize o módulo `expo-secure-store`. Ele encripta os dados no dispositivo usando o **Keychain** (iOS) e o **Key Store** (Android).
- **No Desktop (Tauri)**: Utilize a API nativa de Keyring ou armazene arquivos criptografados usando algoritmos simétricos robustos (como AES-GCM-256) onde a chave de encriptação seja gerada e mantida no Keychain nativo do sistema operacional através de um plugin como `tauri-plugin-stronghold`.
- **Em Híbridos/PWA**: Caso precise armazenar tokens offline, utilize mecanismos baseados no IndexedDB encapsulados por criptografia ativada na sessão do usuário ou delegue a segurança de credenciais para cookies do tipo `httpOnly` com a flag `Secure` ativa quando em trânsito web.

### 4.2 Criptografia em Trânsito e Comunicação
- **TLS Pinning (Mobile Nativo)**: Em projetos que lidam com transações financeiras ou dados sensíveis de clientes, implemente o TLS Pinning para mitigar ataques de Man-in-the-Middle (MitM). Isso força o aplicativo a se comunicar exclusivamente com servidores que apresentem o certificado SSL exato previamente embutido no app.
- **Content Security Policy (CSP)**: Configure uma diretiva de CSP rígida. Bloqueie a execução de scripts em linha (`unsafe-inline`) e limite as conexões e fontes de dados exclusivamente para domínios explicitamente autorizados na configuração do aplicativo.

### 4.3 Isolamento de IPC e Minimizações
- **Isolamento de IPC no Tauri**: Desative o acesso direto a APIs globais do sistema de arquivos e execução de comandos shell a partir da janela do navegador do Tauri. Toda e qualquer ação de sistema operacional deve passar por um comando Rust intermediário (IPC Command) que higieniza e valida os parâmetros antes de executar a ação.
  - *Exemplo incorreto*: Chamar `exec` do shell enviando uma string montada pelo frontend.
  - *Exemplo correto*: Frontend envia um ID de operação estruturado e o backend Rust carrega o comando estaticamente correspondente de maneira segura.
- **Prevenção contra Engenharia Reversa (Obfustication)**: Aplique obfuscadores de código JavaScript (ex: `javascript-obfuscator` ou minificadores agressivos como Terser) em builds de produção para dificultar o roubo de lógica proprietária empacotada dentro de binários desktop ou mobile.

---

## 5. Boilerplates e Inicialização Rápida

Para garantir a padronização e evitar o desperdício de tokens gerando setups repetidas vezes, utilize os comandos oficiais e a infraestrutura básica recomendada abaixo.

### 5.1 Inicializando um App Desktop (Tauri)
Para criar um novo aplicativo desktop Tauri integrado com Next.js (React + TypeScript):

```powershell
# Cria a base do projeto Tauri
npx create-tauri-app@latest
# Configurações recomendadas durante o prompt:
# ? Project name: jamesystem-desktop-app
# ? Choose which package manager to use: npm
# ? Choose your window manager: Cargo (Rust)
# ? Choose your frontend framework: React
# ? Choose your template: Next.js (TypeScript)

# Para rodar o ambiente de desenvolvimento local
npm run tauri dev

# Para gerar o build de produção nativo
npm run tauri build
```

### 5.2 Inicializando um App Celular (Expo)
Para criar um aplicativo mobile nativo limpo usando Expo, TypeScript e Expo Router:

```powershell
# Cria o app usando a estrutura padrão de rotas baseadas em arquivos
npx create-expo-app@latest jamesystem-mobile-app --template tabs

# Instala a dependência recomendada para armazenamento seguro
npx expo install expo-secure-store

# Para rodar localmente
npx expo start
```

### 5.3 Inicializando um App Híbrido (Capacitor)
Para acoplar o Capacitor a um projeto Next.js já existente:

```powershell
# Instala o core do Capacitor e a CLI como dependência de desenvolvimento
npm install @capacitor/core
npm install -D @capacitor/cli

# Inicializa o arquivo de configuração do Capacitor no projeto
npx cap init jamesystem-hybrid-app com.jamesystem.hybridapp --web-dir=out

# Adiciona as plataformas nativas
npm install @capacitor/android @capacitor/ios
npx cap add android
npx cap add ios

# Fluxo de build e sincronização:
# 1. Ajuste next.config.js para gerar exportação estática (output: 'export')
# 2. Gere o build estático: npm run build
# 3. Sincronize com os arquivos nativos: npx cap sync
# 4. Abra os projetos nos editores nativos para compilação final: npx cap open android | npx cap open ios
```
