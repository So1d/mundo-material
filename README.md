# Mundo do Material - Mockups Interativos dos RFS

Este diretório contém os protótipos de alta fidelidade e interativos desenvolvidos para validar exclusivamente os **Requisitos Funcionais (RFS)** do trabalho de Engenharia de Software.

## 🚀 Como Executar
Basta dar um duplo clique no arquivo [index.html](file:///home/machado/Downloads/alano/index.html) ou abri-lo em qualquer navegador web moderno. O protótipo é autônomo, responsivo e não necessita de nenhum servidor ou banco de dados externo.

---

## 🛠️ Tecnologias Utilizadas
1. **Estrutura:** HTML5 Semântico com foco em acessibilidade e IDs únicos.
2. **Estilização:** CSS3 Vanilla no estilo minimalista/brutalist (modo escuro) baseado no Sourcehut (sr.ht) — livre de gradients, sombras e arredondamentos desnecessários.
3. **Comportamento e Simulação:** JavaScript nativo (ES6+) para gerenciamento de estado em tempo real e simulação interativa dos fluxos operacionais (com suporte a tecla `Esc` para fechar modais).
4. **Gráficos:** Chart.js via CDN para plotagem de relatórios e previsões.
5. **Ícones:** Baseado em textos e símbolos nativos da web (sem ícones externos de decoração).

---

## 📋 Mapeamento de Requisitos Funcionais (RFS)

O protótipo conta com um **assistente flutuante ("Mapeamento RFS")** no canto inferior esquerdo. Ao clicar em qualquer requisito na lista, o painel correto é aberto, o widget correspondente é realçado com uma borda brilhante e instruções de teste são exibidas em tela.

Aqui está o resumo de como cada RF foi simulado:

| Requisito | Título / Descrição | Onde testar no Protótipo |
| :--- | :--- | :--- |
| **RF01** | Solicitar materiais | Guia **Solicitações** &rarr; Nova Solicitação. |
| **RF02** | Gerenciar produtos em estoque | Guia **Estoque & Lotes** (Lista) &rarr; Tabela de saldos físicos. |
| **RF03** | Código do lote no recebimento | Guia **Estoque & Lotes** (Entrada) &rarr; Campo obrigatório no formulário de entrada. |
| **RF04** | Gerar ordem de compra (Estoque Baixo) | Guia **Ordens de Compra** &rarr; Sistema gera automaticamente uma OC no status `Gerada` se o estoque descer abaixo do mínimo. |
| **RF05** | Entregas fornecedores rejeitadas | Guia **Entregas Fornecedores** (Rejeitadas) &rarr; Log e registro de devoluções. |
| **RF06** | Status das ordens de compra | Guia **Ordens de Compra** &rarr; Tabela mostrando status das OCs. |
| **RF07** | Registrar entrada de materiais | Guia **Estoque & Lotes** (Entrada) &rarr; Formulário de entrada física de insumos. |
| **RF08** | Gerenciar status da entrega | Guia **Entregas Fornecedores** (Status) &rarr; Linha do tempo visual simulando o trajeto físico dos pedidos. |
| **RF09** | Relatório de estoque para contabilidade | Guia **Relatórios & Previsão** &rarr; Tabela e botão de emissão. |
| **RF10** | Gerenciar fornecedores | Guia **Cadastros** (Fornecedores) &rarr; Adicionar e visualizar fornecedores. |
| **RF11** | Gerenciar Material | Guia **Cadastros** (Materiais) &rarr; Adicionar e cadastrar itens no catálogo. |
| **RF12** | Registrar formas de pagamento | Guia **Pagamentos** (Liquidante) &rarr; Liquidação de faturas de OCs especificando a forma de pagamento. |
| **RF13** | Emitir comprovante de pagamentos | Guia **Pagamentos** (Relatório) &rarr; Botão "Comprovante" abre recibo digital pronto para impressão. |
| **RF14** | Emitir relatórios de pagamentos | Guia **Pagamentos** (Relatório) &rarr; Tabela e exportação de pagamentos. |
| **RF15** | Pesquisa de ordem de compra | Guia **Ordens de Compra** &rarr; Barra de pesquisa rápida que filtra instantaneamente por fornecedor, item ou status. |
| **RF16** | Ajustes manuais no inventário | Guia **Estoque & Lotes** (Ajuste) &rarr; Ajuste manual com justificativa e responsável obrigatórios. |
| **RF17** | Relatórios de solicitações | Guia **Relatórios & Previsão** &rarr; Gráfico de rosca mostrando solicitações atendidas vs rejeitadas. |
| **RF18** | Registrar movimentações de estoque | Guia **Dashboard** &rarr; Linha do tempo de auditoria contendo cada registro e movimentação. |
| **RF19** | Previsão de consumo (7 dias) | Guia **Relatórios & Previsão** &rarr; Gráfico de linha simulando a estimativa preditiva do consumo futuro de insumos. |
| **RF20** | Gerenciar Usuário | Guia **Usuários** &rarr; Cadastro e gerenciamento de perfis. |
