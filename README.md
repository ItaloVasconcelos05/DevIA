# 🚀 App Painel Elevador - Atualizações Dinâmicas (DevIa)

Este projeto foi desenvolvido como solução para o desafio de criação de interfaces móveis responsivas com necessidade de atualizações rápidas, simulando um painel de elevador corporativo.

O objetivo principal é demonstrar a capacidade de gerenciar estados locais e aplicar correções de código em tempo real, sem a necessidade de gerar novas builds completas (rebuilds) ou depender de aprovação em lojas de aplicativos.

## 🛠️ Tecnologias e Conceitos Utilizados

* **React Native & Expo:** Base do desenvolvimento ágil para a interface mobile.
* **Gestão de Estado (`useState`):** Controle dinâmico do tema (Modo Claro / Modo Escuro) através de um componente `<Switch>`.
* **Navegação de Conteúdo (`ScrollView`):** Implementação de rolagem fluida para a lista de notícias e comunicados do elevador.
* **EAS Build:** Geração do instalador `.apk` na nuvem do Expo.
* **EAS Update (OTA - Over-The-Air):** Envio de correções (patches) diretas para o aplicativo, atualizando o código JavaScript de forma invisível para o usuário.

## 🔗 Entregáveis e Provas de Execução

Abaixo estão os links gerados pelos servidores do Expo que comprovam a infraestrutura configurada neste projeto:

1.  **URL Interna (Build EAS):**
    * Link para o artefato gerado (APK para testes internos): 
    * [Acessar Build no Expo](https://expo.dev/accounts/italovasconcelos/projects/DevIa/builds/fd446ef9-3517-41e4-b4de-1b36e393f59e)
2.  **Correção de Bug Visual (EAS Update / OTA):**
    * Link do painel comprovando o envio do patch via ar corrigindo a cor do texto no modo escuro:
    * [Acessar Update no Expo](https://expo.dev/accounts/italovasconcelos/projects/DevIa/updates/e7b55fd6-7edf-4ecd-b62a-c8b007c74754)

## 🏃 Como rodar localmente

Caso deseje inspecionar o código e rodar no seu próprio ambiente de desenvolvimento:

1. Clone o repositório.
2. Instale as dependências com `npm install` ou `npx expo install`.
3. Inicie o servidor de desenvolvimento com `npx expo start`.
4. Escaneie o QR Code com o aplicativo Expo Go no seu celular ou rode em um emulador Android/iOS.
