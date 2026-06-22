# MoveCorp - Mobilidade Inteligente

MoveCorp e uma plataforma web de mobilidade corporativa inteligente projetada para otimizar o transporte de colaboradores, reduzir custos operacionais com fretamento consolidado e fornecer rastreamento em tempo real para todas as partes envolvidas.

O sistema e composto por tres portais distintos integrados (Funcionario, Motorista e Administrador), permitindo uma gestao ponta a ponta desde a roteirizacao ate a verificacao de presenca e uso de creditos.

## Tecnologias Utilizadas

O projeto foi desenvolvido utilizando uma stack moderna e focada em performance:

* Core: React 19.2 e Vite 8.0
* Roteamento: React Router DOM 7.13
* Mapas e Geolocalizacao: Leaflet 1.9 e React Leaflet 5.0
* Icones: Lucide React 1.7
* Estilizacao: Vanilla CSS utilizando CSS Variables para consistencia visual de design e suporte a temas

## Estrutura do Projeto

A estrutura de diretorios organiza o codigo de forma modular:

* src/components: Componentes reutilizaveis compartilhados na aplicacao, como menus de navegacao (BottomNav), marcadores personalizados do mapa (MapMarkers) e o painel de notificacoes (NotificationsPanel).
* src/data: Armazena dados de teste (mockData.js) para simular o comportamento do banco de dados.
* src/pages: Paginas da aplicacao organizadas por perfil de acesso:
  * splash: Tela de carregamento inicial.
  * login: Tela de selecao de perfil (Funcionario, Motorista, Administrador).
  * employee: Funcionalidades destinadas ao colaborador da empresa.
  * driver: Funcionalidades destinadas ao motorista do fretado.
  * company: Painel administrativo de controle de rotas, funcionarios e simulacoes.

## Funcionalidades por Perfil de Acesso

### 1. Portal do Funcionario (Colaborador)
Interface responsavel por garantir a melhor experiencia de trajeto para o colaborador no dia a dia.

* Rastreamento em Tempo Real: Visualizacao em mapa interativo (via Leaflet) da posicao exata da van corporativa em relacao ao ponto de embarque do funcionario, acompanhado pelo calculo de tempo estimado de chegada (ETA).
* Carteira de Creditos de Mobilidade: Exibicao do saldo de creditos concedidos pela empresa. O colaborador pode realizar simulacoes de adicao de saldo ou converter creditos remanescentes diretamente para o cartao de Vale-Transporte tradicional (VT).
* Cancelamento de Viagem: Sistema de cancelamento preventivo para otimizacao de vagas. Caso o colaborador nao utilize a van no dia, pode cancelar a rota, notificando o motorista e liberando o assento para outro colega. O sistema alerta sobre as politicas de advertencias por faltas sem justificativa.
* Avaliacao da Viagem: Apos a conclusao do trajeto, o colaborador pode avaliar o motorista e o veiculo com notas de 1 a 5 estrelas e adicionar comentarios.

### 2. Portal do Motorista
Interface focada na facilidade de uso operacional durante a conducao das vans.

* Controle de Viagem e Paradas: Fluxo intuitivo para iniciar a rota de trabalho, marcar chegada em cada parada e abrir direcoes de navegacao externa via GPS (como Google Maps).
* Lista de Embarque e Checklist: Lista dinamica de passageiros por ponto de parada. O motorista realiza o check-in dos passageiros embarcados ou registra faltas (ausentes), ajudando a manter o controle de capacidade.
* Relatorio de Parada Concluida: Ao finalizar cada ponto de parada, a interface exibe um resumo dos passageiros que embarcaram e dos ausentes antes de prosseguir na rota.
* Historico de Rotas: Acesso ao historico de viagens anteriores concluidas para fins de prestacao de contas e analise de desempenho.

### 3. Portal do Administrador (Empresa)
Dashboard completo para analistas de recursos humanos e gestores de frota.

* Dashboard Operacional: Visao geral da operacao em tempo real, exibindo quantidade de colaboradores cadastrados, ocupacao media total dos veiculos da frota, numero de veiculos ativos em rota e controle de ocorrencias e atrasos.
* Mapa de Monitoramento de Frotas: Visualizacao centralizada de todas as vans ativas na malha urbana, indicando rotas com operacao normal e rotas criticas com atrasos ou baixa ocupacao.
* Gestao de Colaboradores: Listagem de funcionarios com informacoes sobre departamento, rota associada, saldo de creditos e registro de penalidades (advertencias). Suporta importacao de planilhas Excel (XLSX/CSV) para atualizacao em massa.
* Gestao de Creditos Corporativos: Ferramenta de controle do orcamento de transporte corporativo, com distribuicao de creditos em lote para toda a base de colaboradores ativos e analise da taxa de conversao de creditos em VT vs. uso de fretamento.
* Roteirizacao por Inteligencia Artificial: Funcionalidade de otimizacao automatica que reagrupa linhas de transporte para reduzir custos com quilometragem e tempo de deslocamento.
* Simulador de Demanda e Custos: Ferramenta que projeta a quantidade de vans necessarias e rotas recomendadas com base na quantidade de colaboradores elegiveis, apresentando o custo comparativo detalhado e a economia gerada em relacao ao Vale-Transporte convencional.

## Como Executar o Projeto

### Pre-requisitos
* Node.js (versao 18.0.0 ou superior recomendada)
* Gerenciador de pacotes npm (versao 9.0.0 ou superior)

### Instalacao das Dependencias
Para instalar todas as bibliotecas necessarias listadas no arquivo package.json, execute o comando abaixo no terminal da pasta raiz:

```bash
npm install
```

### Executar em Ambiente de Desenvolvimento
Para rodar a aplicacao localmente com atualizacao automatica em tempo real (HMR), execute:

```bash
npm run dev
```
Apos rodar o comando, o Vite disponibilizara um endereco local (ex: http://localhost:5173/) para abrir a aplicacao no navegador.

### Compilar para Producao
Para gerar os arquivos estaticos otimizados para o deploy em producao, use:

```bash
npm run build
```
Os arquivos gerados serao salvos no diretorio dist.

### Visualizar build de producao localmente
Para testar os arquivos gerados no processo de build localmente em um servidor de producao simulado, execute:

```bash
npm run preview
```
