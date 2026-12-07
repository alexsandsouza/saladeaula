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


## Acesso exclusivo do professor (implantação privada)

A opção C usa um servidor Node.js 22+, sem dependências adicionais. A tela de login é servida antes da aplicação e todos os arquivos compilados exigem sessão, inclusive JavaScript e CSS. A senha é verificada por hash scrypt com salt; a sessão usa cookie HttpOnly, SameSite=Strict e Secure em HTTPS, com duração de oito horas. Após dez falhas em dez minutos, o login fica temporariamente bloqueado. Reiniciar o servidor encerra as sessões.

**Não confundir com GitHub Pages:** o Pages não executa o servidor Node. O endereço público atual e o código público continuam acessíveis enquanto existirem. Para acesso realmente exclusivo, hospede o servidor em ambiente privado, coloque o repositório em modo privado (ou mova o código para outro repositório privado), desative o Pages público e remova outras cópias públicas controladas pelo proprietário. Cópias feitas anteriormente por terceiros não podem ser revogadas.

### Configuração (Linux/VPS)
1. Execute `npm ci` (ou `npm install` se não houver lockfile), `npm test` e `npm run build`.
2. Escolha uma senha forte e única. Gere o hash localmente, sem registrar a senha no Git:
```bash
read -rsp "Senha do professor: " PASS; echo
printf '%s' "$PASS" | node -e 'const c=require("node:crypto");let p="";process.stdin.setEncoding("utf8");process.stdin.on("data",x=>p+=x);process.stdin.on("end",()=>{const s=c.randomBytes(16).toString("hex");console.log(s+":"+c.scryptSync(p,s,64).toString("hex"))})'
unset PASS
```
3. Configure as variáveis no ambiente protegido do serviço (não no Git): `PROFESSOR_USER` (por exemplo professor), `PROFESSOR_PASSWORD_HASH` (resultado anterior), `APP_ORIGIN` (origem HTTPS real sem caminho ou barra final), `PORT` (4173 por padrão). Para teste local use `http://127.0.0.1:4173` como origem.
4. Execute `node server/private.mjs`. Configure um proxy reverso HTTPS para encaminhar o caminho /saladeaula/ ao servidor 127.0.0.1:4173. Não exponha dist diretamente via Nginx/Apache/CDN. Desative cache de conteúdo privado.
5. Teste o login, logout, acesso direto a assets sem sessão e as três aulas antes de desativar a publicação anterior. O endereço privado será a origem configurada seguida de /saladeaula/.

O login não cria contas de estudantes, não oferece cadastro nem recuperação pública de senha; a senha pode ser substituída pelo administrador do servidor, reiniciando o serviço. A publicação atual não é alterada por esta branch.
