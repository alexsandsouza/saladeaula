# Sala de Aula

Ambiente de apresentações didáticas interativas do Prof. Alexsander Farias. React + Vite + TypeScript. Versão inicial demonstrativa, sem backend.

## Executar localmente

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Conteúdo

Edite `src/content/lessons.ts` para cadastrar disciplinas, aulas, slides, conceitos, diagramas e perguntas. Os exemplos de Sistemas Operacionais e Engenharia de Software são demonstrativos. Use IDs estáveis para compartilhar links.

## Publicação

Em Settings → Pages, selecione GitHub Actions. Em Actions → Publicar Sala de Aula, execute Run workflow caso necessário. O endereço previsto é https://alexsandsouza.github.io/saladeaula/.

O repositório e o conteúdo são públicos. Não publique notas, gabaritos restritos, credenciais ou dados pessoais de estudantes. O tema é salvo localmente. A versão não possui login, banco de dados ou registro acadêmico.

## Recursos

Menu lateral, navegação por teclado, tela cheia (quando suportada), tema claro/escuro, questões interativas, layout responsivo e links diretos por slide.

## Versão 1.1 - biblioteca didática

Componentes em `src/components/Didactic.tsx`: infográfico SVG, tabela, gráfico, mapa mental, linha do tempo, fotografia com fonte/licença, flashcard, atividade reflexiva e simulador FCFS/Round Robin. Os blocos são declarados em `src/content/lessons.ts`. A aula de Sistemas Operacionais demonstra os componentes. `npm test` valida o motor do simulador (Node 22). A foto é carregada externamente do Wikimedia Commons, com fallback em caso de falha. A reflexão é temporária, sem envio de dados.

## Validação de publicação

O CI executa testes unitários e um teste de navegação em Chromium sobre o build antes de publicar, seguido de uma verificação da URL publicada. Em caso de falha de inicialização, a página apresenta instruções de recuperação em vez de ficar vazia.

## v1.2 - Currículo de Sistemas Operacionais

Plano PPC 2026, seis unidades, 31 objetos de conhecimento (OC 341 a OC 371). O OC 341 é a primeira aula, baseada nos quatro excertos fornecidos de Maziero, Silberschatz e Tanenbaum. Os demais OCs ficam como planejados até receber materiais. Os cursos compartilham o conteúdo. Não são publicados os PDFs nem o plano original. O modo desktop ajusta proporcionalmente o slide à altura disponível; em telas móveis o conteúdo flui com rolagem. A biblioteca anterior e o motor de escalonamento são mantidos para futuras aulas. Testes de navegador verificam 25 slides e os controles em duas resoluções.

## v1.3 - OC 341 revisado

Aula 01 reconstruída com 29 slides na ordem da apresentação fornecida pelo professor. Duração sugerida: 100 min. Componentes nativos em React: revelação de respostas, simulação de leitura, cronologia e ilustrações vetoriais. A adaptação usa o conteúdo do PPTX e suas notas, não publica o arquivo ou suas fotografias de terceiros. Testes de navegador percorrem os 29 slides e interações.

## v1.4 - Apresentação visual OC 341

Canvas responsivo preenchendo a altura útil, composições por slide, fotos de referência do Wikimedia Commons com créditos e fallback vetorial, diagramas, gráficos e simulação animada com sete passos. O conteúdo e a ordem dos 29 slides seguem o PPTX fornecido. Fotografias substitutas são usadas quando não há licença conhecida para a imagem original. Os demais OCs continuam intactos.

## v1.5 - Aula 02 OC 342

39 slides conforme o PowerPoint do professor, com gráficos manipuláveis de utilização de CPU e Amdahl, diagramas de memória, SMP, UMA/NUMA, rede e clusters, animações de monotarefa/multitarefa, rodízio e comparação multicore, e atividades com revelação. As figuras bibliográficas foram redesenhadas, não copiadas; duas fotos alternativas do Wikimedia Commons são referenciadas com licença e fallback. Testes unitários e testes de navegador das duas aulas.

## v1.6 - Aula 03 OC 343

32 slides do PPTX animado do professor, reconstruídos em React. Diagramas de barramentos, estrutura do SO, interrupções, hierarquia de memória, gráfico logarítmico de latências, conversão TB/GiB, cache LRU (sequência original com 70% de acertos), caminho do dado, E/S e boot, diagnóstico e atividades. As figuras dos livros foram redesenhadas; as fotos do PPTX não foram republicadas, e a foto alternativa da CSIRO possui crédito. Os valores históricos são mantidos como exemplos dos livros. Testes das três aulas.


## Login exclusivo no GitHub Pages

A tela de login usa Firebase Authentication com e-mail/senha, recuperação de senha e sessão por aba. Somente o UID do professor configurado pode abrir a interface. Não há cadastro pela interface. Os arquivos estáticos e o repositório público continuam acessíveis diretamente: não use para dados privados.

### Ativar
1. Crie um projeto dedicado em https://console.firebase.google.com/ e registre um aplicativo Web.
2. Em Authentication > Sign-in method, habilite Email/Password. Em Users, adicione a conta do professor com senha forte e copie seu UID. Não envie a senha ao GitHub.
3. Em Authentication > Settings > Authorized domains, adicione alexsandsouza.github.io.
4. Edite `src/auth-config.ts` com apiKey, authDomain, projectId, appId e professorUid; defina enabled: true e publique. Os dados de configuração Web e UID não são credenciais privadas.
5. Teste login válido, inválido, conta não autorizada, recuperação e saída. O CI local simula as respostas Firebase somente no navegador de testes para validar rejeição de senha incorreta, UID não autorizado, entrada, saída e navegação pelas quatro aulas. Em produção, o teste verifica a tela de login e o bloqueio de links diretos sem sessão. A validação com credenciais reais deve ser feita pelo professor.

A autenticação está ativa no projeto saladeaula-dd66d. O acesso provisório foi removido. Uma configuração incompleta bloqueia a interface. Nenhuma senha é definida no código.

## v1.7 - Aula 04 OC 344

33 slides na sequência do PPTX animado: dispositivos, conversão A/D e D/A, velocidades logarítmicas, registradores de E/S, PCI e PCIe, chipset, polling, interrupções, DMA, pipeline e CPU superescalar. Simulações nativas, gráfico de ganho 3n/(n+2), atividades e referências. Ilustrações originais em SVG substituem fotos comerciais e figuras do livro; números de interface mantidos como referências históricas, com ressalva de desempenho real. As aulas anteriores e os menus recolhíveis foram preservados.


## v2.0 — FAROL Interactive Learning Experience

Design system minimalista em CSS, sem novas dependências. Central docente com busca de títulos e conceitos, favoritos, mapa navegável de quatro OCs, revisão por flashcards derivados dos textos das aulas, anotações por slide e cronômetro (somente enquanto o diálogo está aberto). Laboratórios: utilização da CPU e pipeline ideal parametrizáveis, com hipóteses explícitas. Navegação entre aulas ao final dos slides, retorno à última posição e preservação do modo apresentação. Notas, favoritos e posição são locais ao navegador, não sincronizados nem criptografados; não inserir dados sensíveis. Autenticação Firebase e conteúdo das quatro aulas permanecem inalterados. Testes de navegador cobrem os novos controles e os 133 slides. Não inclui nesta fase IA generativa, 3D, quadro branco, progresso por aluno ou sincronização de dados. Evolução incremental conforme SPECTION, sem ampliar dependências.
