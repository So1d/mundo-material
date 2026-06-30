# Mundo do Material - Protótipo de Homologação de Requisitos Funcionais

Este diretório contém a implementação do protótipo interativo desenvolvido para a validação dos vinte Requisitos Funcionais (RFS) descritos no escopo do projeto da disciplina de Engenharia de Software.

## Instruções de Execução

O protótipo foi desenvolvido como uma Single Page Application (SPA) estática. Para executá-lo:

1. Acesse o diretório do projeto.
2. Abra o arquivo index.html em qualquer navegador de internet moderno.

A aplicação é autônoma, roda inteiramente no cliente e não necessita de banco de dados local ou servidores adicionais.

## Tecnologias Utilizadas

* Estrutura: HTML5 semântico.
* Estilização: CSS3 nativo seguindo uma identidade visual minimalista em modo escuro inspirada no Sourcehut (sr.ht), com fontes monoespacadas e foco em legibilidade.
* Lógica e Estado: JavaScript (ES6) nativo para gerenciamento de dados em memória e comportamento interativo de formulários e tabelas.
* Gráficos: Biblioteca Chart.js carregada via CDN para renderização de relatórios.

## Organização da Interface e Funcionalidades

A interface principal está dividida em módulos acessíveis através do menu lateral:

* Dashboard: Exibe indicadores consolidados de estoque, ordens abertas e devoluções, além da linha do tempo de auditoria (histórico geral de logs do sistema).
* Solicitações: Formulário de requisição de materiais por operadores e histórico de solicitações processadas.
* Estoque e Lotes: Visualização física de saldo em estoque, formulário de recebimento de cargas vinculadas a Ordens de Compra e ferramenta de ajuste manual de inventário.
* Ordens de Compra: Tabela geral de ordens emitidas com status dinâmicos e sistema de pesquisa rápida.
* Entregas Fornecedores: Acompanhamento de rotas logísticas e registro de ocorrências de cargas rejeitadas na triagem.
* Pagamentos: Liquidante financeiro de faturas de fornecedores e histórico de transações com emissão de comprovantes imprimíveis.
* Cadastros: Cadastro de novos fornecedores e inclusão de materiais no catálogo técnico da empresa.
* Relatórios e Previsão: Gráficos dinâmicos de balanço de solicitações e de previsão preditiva de consumo para os próximos sete dias.
* Usuários: Listagem e cadastro de colaboradores com diferentes perfis de acesso no sistema.

## Assistente de Validação (Mapeamento RFS)

Para fins de correção e auditoria acadêmica, o protótipo inclui um assistente flutuante no canto inferior esquerdo intitulado "Mapeamento RFS". 

Ao abrir o menu e selecionar qualquer um dos vinte requisitos (RF01 a RF20):
1. A aplicação navega automaticamente para a guia correspondente.
2. O formulário ou tabela responsável pelo requisito é realçado temporariamente com uma borda azul.
3. Um aviso em tela explica o comportamento esperado para a validação daquele requisito.

Esta abordagem permite testar individualmente as restrições e fluxos de cada funcionalidade em uma interface limpa, onde as etiquetas técnicas de requisitos não poluem o fluxo normal de uso do sistema.

## Simulação de Fluxos Operacionais

O sistema de estado interno permite simular cenários realistas durante os testes:

* Validação de Saldo: Se uma solicitação exceder o saldo atual em estoque, o sistema altera o status da requisição para "Rejeitada", registrando a recusa no log geral de movimentações.
* Compra Automática: Reduzir a quantidade de cimento ou tijolo abaixo do limite mínimo definido dispara de forma automatizada a emissão de uma nova Ordem de Compra para reposição de estoque.
* Lote Obrigatório: A entrada física de materiais exige a inserção e associação do lote correspondente, atualizando o catálogo com a informação registrada.
* Ajuste com Justificativa: Alterações manuais de contagem de estoque bloqueiam o envio caso o nome do responsável ou a justificativa não sejam informados.
* Ciclo de Sete Dias: O botão no cabeçalho permite avançar o ciclo de tempo do sistema, recalculando os dados de consumo futuro e consolidando o balanço de ativos contábeis.
