import type {Lesson} from './lessons';
export const oc345:Lesson={
  "id": "oc345",
  "oc": 345,
  "subject": "Sistemas Operacionais",
  "title": "Tradutor, Interpretador, Linker, Loader e Depurador",
  "duration": "100 min",
  "slides": [
    {
      "id": "intro",
      "eyebrow": "Sistemas Operacionais: do código-fonte ao programa em execução",
      "title": "Sistemas Operacionais: do código-fonte ao programa em execução",
      "lead": "",
      "note": "Boas-vindas. Hoje a pergunta da aula é: o que acontece entre o programador escrever um código e esse código virar um programa rodando? Vamos conhecer as ferramentas que fazem essa viagem: tradutores (montador e compilador), interpretador, ligador (linker), carregador (loader) e depurador. Duração sugerida: 2 aulas de 50 minutos. A ilustração mostra a ideia geral: código-fonte, tradução, código binário, programa em execução."
    },
    {
      "id": "slide-02",
      "eyebrow": "Conteúdo Programático",
      "title": "Conteúdo Programático",
      "lead": "",
      "note": "Apresente o caminho da aula seguindo a vida de um programa: primeiro ele é traduzido (montador, compilador ou interpretador), depois ligado às bibliotecas (linker), carregado na memória (loader) e, quando dá problema, investigado com o depurador."
    },
    {
      "id": "slide-03",
      "eyebrow": "Objetivos de aprendizagem",
      "title": "Objetivos de aprendizagem",
      "lead": "",
      "note": "Objetivos escritos com verbos da taxonomia de Bloom. O último (aplicar) é trabalhado na simulação do depurador e na atividade prática de fixação 3."
    },
    {
      "id": "slide-04",
      "eyebrow": "Onde paramos",
      "title": "Onde paramos",
      "lead": "",
      "note": "Retomada rápida da Aula 04. Pergunte: o que o pipeline busca na memória? Instruções de máquina, sequências de bytes. Ninguém programa escrevendo bytes; então alguém precisa traduzir. Esse é o gancho da aula de hoje."
    },
    {
      "id": "slide-05",
      "eyebrow": "Você escreveu um programa em C…",
      "title": "Você escreveu um programa em C…",
      "lead": "",
      "note": "Pergunte à turma: quando você compila um “olá, mundo”, quem escreveu o código do printf? Colete hipóteses. Revele os três cartões em sequência, um por clique: traduzir é o papel do compilador ou montador; juntar é o papel do ligador (linker), que busca o printf na biblioteca padrão; colocar na memória é o papel do carregador (loader). E quando algo dá errado, entra o depurador. Toda a aula detalha essa cadeia."
    },
    {
      "id": "slide-06",
      "eyebrow": "A viagem do código-fonte até o processo",
      "title": "A viagem do código-fonte até o processo",
      "lead": "",
      "note": "Maziero (seção 15.4): quando o programa soma.c é compilado, ligado a bibliotecas, carregado na memória e executado, cada nome usado no código (variável, função) é transformado em um endereço de memória. O infográfico monta a cadeia da esquerda para a direita: o compilador gera o arquivo-objeto (.o no UNIX, .obj no Windows), com o código binário e uma tabela de símbolos; o ligador junta os objetos e bibliotecas e gera o executável; o carregador põe o executável na memória e cria o processo. Os comandos em cinza são os equivalentes no Linux. Clique três vezes para revelar as três grandes etapas."
    },
    {
      "id": "slide-07",
      "eyebrow": "O mesmo programa em três níveis",
      "title": "O mesmo programa em três níveis",
      "lead": "",
      "note": "Exemplo extraído de Maziero (seção 15.4): o programa soma.c usa nomes (soma, i, main, printf). Na listagem compilada, as instruções aparecem em Assembly à direita e em hexadecimal à esquerda; por exemplo, “push %rbp” é o byte 55 e “mov %rsp,%rbp” é 48 89 e5. As três linhas do meio e da direita são trechos dessa listagem (não correspondem uma a uma às linhas em C). Ponto-chave do livro: no código compilado não há mais referências a nomes simbólicos, apenas a endereços. Os nomes têm de ser traduzidos em endereços em algum momento entre a escrita e a execução."
    },
    {
      "id": "slide-08",
      "eyebrow": "A família dos tradutores",
      "title": "A família dos tradutores",
      "lead": "",
      "note": "Um tradutor é qualquer programa que converte um programa de uma linguagem para outra. Silberschatz (seção 2.5) lista compiladores, montadores, depuradores e interpretadores entre os “programas de suporte a linguagens de programação”, fornecidos com o SO ou baixados à parte. O montador traduz Assembly, quase um para um, para código de máquina. O compilador traduz uma linguagem de alto nível inteira antes da execução. O interpretador traduz e executa ao mesmo tempo, instrução por instrução. Maziero (seção 32.4) ainda cita o tradutor dinâmico, que traduz trechos de código durante a execução. Pergunte: em qual grupo está o Python que vocês usam?"
    },
    {
      "id": "slide-09",
      "eyebrow": "Montador: troca nomes curtos por números",
      "title": "Montador: troca nomes curtos por números",
      "lead": "",
      "note": "Exemplos da listagem do programa soma.c em Maziero (seção 15.4): cada instrução Assembly tem seu código em hexadecimal; “push %rbp” é 55, “jle” (salte se menor ou igual) é 7e cb. O montador faz essa troca, quase uma linha por instrução, e por isso o Assembly depende do processador. Silberschatz (seção 3.4.1) usa exatamente essa cadeia como exemplo de produtor e consumidor: o compilador produz código de montagem, consumido pelo montador; o montador produz módulos-objeto, consumidos pelo carregador. Analogia: o montador é como trocar abreviações de uma receita (“cs” = colher de sopa) pelo texto completo."
    },
    {
      "id": "slide-10",
      "eyebrow": "Compilador: um projeto em C, passo a passo",
      "title": "Compilador: um projeto em C, passo a passo",
      "lead": "",
      "note": "Tanenbaum (seção 1.8.3, Figura 1.30): cada arquivo .c passa pelo pré-processador C, que lê os arquivos de cabeçalho .h e expande macros; depois o compilador C gera um arquivo-objeto .o para cada .c. Quando todos os .o estão prontos, o ligador (linker) os combina num único binário executável, incluindo as funções de biblioteca usadas (libc.a) e resolvendo as referências entre funções. Como o sistema operacional tem milhares de arquivos, o programa make lê o Makefile e recompila só o que mudou. Exemplo de laboratório: gcc -c main.c gera main.o; gcc main.o help.o other.o -o app faz a ligação."
    },
    {
      "id": "slide-11",
      "eyebrow": "Tradução de livro ou intérprete ao vivo?",
      "title": "Tradução de livro ou intérprete ao vivo?",
      "lead": "",
      "note": "Analogia: um livro traduzido para o português é lido rapidamente quantas vezes você quiser, mas a tradução demorou meses e vale só para aquele idioma. Um intérprete numa palestra traduz cada frase na hora: começa logo e serve para qualquer palestra, mas cada frase leva mais tempo. Pergunte: em qual situação vocês preferem cada um? Use as respostas para introduzir a comparação do próximo slide."
    },
    {
      "id": "slide-12",
      "eyebrow": "Compilador × interpretador",
      "title": "Compilador × interpretador",
      "lead": "",
      "note": "Tanenbaum (seção 1.7.5) explica que o código da JVM pode ser enviado pela internet e executado em qualquer computador que tenha o interpretador JVM; um binário compilado para SPARC só roda em SPARC. No capítulo 9 (código móvel), destaca a vantagem de segurança: o interpretador examina cada instrução antes de executá-la e pode impedir acessos indevidos. O custo é o desempenho, como veremos medido no gráfico adiante. Os exemplos de linguagens são usos comuns; várias linguagens têm compiladores e interpretadores."
    },
    {
      "id": "slide-13",
      "eyebrow": "Onde o tempo é gasto em cada caso",
      "title": "Onde o tempo é gasto em cada caso",
      "lead": "",
      "note": "Simulação ilustrativa (proporções fora de escala). No programa compilado, a tradução acontece uma vez, antes; na execução, a CPU só roda instruções de máquina. No interpretado, cada instrução é lida, analisada e só então executada, e isso se repete a cada vez que um laço passa pela mesma linha. É por isso que, num laço de milhões de voltas, o interpretado fica bem mais lento, como mostra o gráfico do próximo slide. Clique duas vezes para revelar as conclusões."
    },
    {
      "id": "slide-14",
      "eyebrow": "O mesmo laço, compilado e interpretado",
      "title": "O mesmo laço, compilado e interpretado",
      "lead": "",
      "note": "Medição feita na preparação desta aula, num computador Linux de 64 bits: o programa em C (compilado com gcc -O0) somou os números de 0 a 99.999.999 em 0,198 s; o mesmo laço em Python 3 levou 4,953 s, cerca de 25 vezes mais. Os números mudam de máquina para máquina, mas a ordem de grandeza se repete. Sugestão de atividade: repita a medição no laboratório com o comando time. Lembre que Python e Java usam truques para diminuir essa diferença (bytecode, compilação just-in-time), como veremos no próximo slide."
    },
    {
      "id": "slide-15",
      "eyebrow": "Java: compila para uma máquina que não existe",
      "title": "Java: compila para uma máquina que não existe",
      "lead": "",
      "note": "Maziero (seção 32.4): um programa Java, ao ser compilado, gera código para uma máquina abstrata, a máquina virtual Java (JVM); essa linguagem de máquina é o bytecode, que não corresponde a nenhum processador real, e a JVM interpreta as operações usando as instruções da máquina real. Tanenbaum (seção 1.7.5) destaca a vantagem: o código JVM pode ser enviado pela internet para qualquer computador com o interpretador JVM; e os programas que chegam podem ser verificados por segurança. Para ganhar desempenho, as JVMs modernas compilam trechos muito usados durante a execução (compilação just-in-time, citada por Tanenbaum na seção 1.8.4). Python e C#/.NET seguem a mesma ideia de código intermediário."
    },
    {
      "id": "slide-16",
      "eyebrow": "Um quebra-cabeça de peças separadas",
      "title": "Um quebra-cabeça de peças separadas",
      "lead": "",
      "note": "Cada arquivo-objeto é uma peça incompleta: ele sabe que precisa do printf, mas não sabe onde o printf está. O ligador encaixa as peças: junta os objetos, procura o que falta nas bibliotecas e define os endereços finais. Pergunte: o que aconteceria se dois arquivos tivessem uma função com o mesmo nome? (O ligador acusa “definição múltipla”.) E se a função não existir em lugar nenhum? (“referência indefinida”, o famoso undefined reference.)"
    },
    {
      "id": "slide-17",
      "eyebrow": "O ligador resolve a tabela de símbolos",
      "title": "O ligador resolve a tabela de símbolos",
      "lead": "",
      "note": "Maziero (seção 15.4): na compilação, o compilador traduz o código-fonte em binário, mas não define os endereços de variáveis e funções; gera um arquivo-objeto com o código e uma tabela de símbolos que descreve as variáveis e funções usadas, onde estão definidas e onde são usadas. Em seguida o ligador pega os objetos com suas tabelas, define os endereços de memória dos símbolos e gera o executável. A saída do terminal é real: o comando nm lista a tabela de símbolos do soma.o. T = código (text) definido no arquivo; B = variável global; U = undefined, usado mas não definido aqui. O printf será encontrado pelo ligador na biblioteca C."
    },
    {
      "id": "slide-18",
      "eyebrow": "Ligação estática × ligação dinâmica",
      "title": "Ligação estática × ligação dinâmica",
      "lead": "",
      "note": "Silberschatz (seção 8.1.5): com bibliotecas vinculadas estaticamente, as bibliotecas do sistema são combinadas pelo carregador à imagem binária do programa, como qualquer outro módulo-objeto. Na vinculação dinâmica, a vinculação é adiada até a execução: um stub é incluído na imagem para cada referência a rotina de biblioteca; ele indica como localizar a rotina residente na memória ou carregá-la, e se substitui pelo endereço da rotina. Vantagens citadas: todos os processos usam uma só cópia do código da biblioteca, e uma atualização da biblioteca vale para todos os programas. Silberschatz (seção 18.6.3.2) descreve o mesmo no Linux: um executável estático começa a rodar assim que é carregado, mas cada programa carrega uma cópia das mesmas funções, o que desperdiça memória e disco. Tanenbaum (seção 3.5.6) chama a biblioteca dinâmica do Windows de DLL."
    },
    {
      "id": "slide-19",
      "eyebrow": "O mesmo “Olá, mundo”, ligado de dois jeitos",
      "title": "O mesmo “Olá, mundo”, ligado de dois jeitos",
      "lead": "",
      "note": "Medição feita na preparação desta aula, num Linux de 64 bits: o mesmo programa “Olá, mundo” gerou um executável de 15.960 bytes (cerca de 15,6 KB) com ligação dinâmica e de 785.336 bytes (cerca de 767 KB) com a opção -static, que copia a biblioteca C para dentro do arquivo: quase 50 vezes maior. O comando ldd lista as bibliotecas dinâmicas de que o executável precisa; aqui aparece a libc.so.6. Ilustra o que Silberschatz (seção 18.6.3.2) diz: a ligação estática desperdiça disco e memória porque cada programa leva sua cópia das funções de biblioteca. Atividade: repita no laboratório e compare."
    },
    {
      "id": "slide-20",
      "eyebrow": "Uma cópia da biblioteca, muitos programas",
      "title": "Uma cópia da biblioteca, muitos programas",
      "lead": "",
      "note": "Tanenbaum (seção 3.5.6, Figura 3.26): quando vários processos usam a mesma biblioteca compartilhada, ela fica na memória uma única vez, e cada processo a mapeia no próprio espaço de endereços. No lugar da função, o ligador inclui uma pequena rotina de stub que liga à função chamada no momento da execução. Silberschatz (seção 18.6.3.2) acrescenta que essas bibliotecas são compiladas como código independente da posição (PIC), que pode executar em qualquer endereço de memória. No diagrama animado, os dois processos chegam à mesma libc. No Windows, esse papel é das DLLs."
    },
    {
      "id": "slide-21",
      "eyebrow": "Dois cliques e o programa abre. Quem fez isso?",
      "title": "Dois cliques e o programa abre. Quem fez isso?",
      "lead": "",
      "note": "Lembre a diferença da Aula 03 entre programa (arquivo no disco) e processo (programa em execução). O carregador faz a passagem de um para o outro. Analogia: o executável é a partitura guardada na gaveta; o carregador coloca a partitura na estante, organiza a orquestra e faz o primeiro sinal para começar."
    },
    {
      "id": "slide-22",
      "eyebrow": "O que o carregador faz no ./programa",
      "title": "O que o carregador faz no ./programa",
      "lead": "",
      "note": "Silberschatz (seção 18.6.3): a execução de um programa no Linux é disparada pela chamada exec(), que substitui o contexto do processo pelo do novo programa. Primeiro o núcleo verifica se o processo tem permissão para executar o arquivo; depois invoca uma rotina de carga. O carregador ELF lê o cabeçalho e mapeia as seções do arquivo para regiões da memória virtual (texto protegido contra gravação, dados inicializados, dados não inicializados, região brk e pilha). Em seguida inicializa o contador de programa com o ponto inicial do cabeçalho ELF, e o processo pode ser escalonado. Em programas dinâmicos, uma pequena função chama a biblioteca de vinculação (no Linux, ld-linux.so), que mapeia as bibliotecas necessárias e resolve os símbolos. Detalhe importante: o carregador não copia tudo para a memória física; as páginas são trazidas sob demanda, quando o programa as acessa."
    },
    {
      "id": "slide-23",
      "eyebrow": "Como o processo fica arrumado na memória",
      "title": "Como o processo fica arrumado na memória",
      "lead": "",
      "note": "Silberschatz (Figura 18.6): o carregador ELF monta essa organização. Embaixo, o texto do programa (protegido contra gravação); depois os dados inicializados e os não inicializados; acima, a região de dados de tempo de execução, cujo fim é o ponteiro brk (o heap, ajustado pela chamada sbrk); no meio, regiões mapeadas, como as bibliotecas compartilhadas; no alto, a pilha e, por fim, a memória do núcleo, invisível ao código de usuário. Maziero (seção 22.3.4) descreve o arquivo ELF por dentro: um cabeçalho, a tabela de cabeçalhos de programa (segmentos a carregar na memória) e a tabela de seções (código, símbolos, dependências). No Windows, o formato equivalente é o PE."
    },
    {
      "id": "slide-24",
      "eyebrow": "Quando o nome vira endereço?",
      "title": "Quando o nome vira endereço?",
      "lead": "",
      "note": "Maziero (seção 15.4) lista cinco momentos em que os nomes simbólicos podem receber endereços: na edição (o programador escolhe; só em sistemas embarcados simples, em Assembly); na compilação (exige conhecer todo o código, impede bibliotecas pré-compiladas; usado nos executáveis .COM); na ligação (o ligador define os endereços a partir das tabelas de símbolos dos objetos); na carga (o carregador define os endereços ao lançar o processo; usado nas bibliotecas dinâmicas, DLL); e na execução (cada endereço é convertido pelo hardware, a MMU). A maioria dos SOs atuais combina ligação, carga e execução. Silberschatz (seção 8.1.2) chama esse processo de vinculação de endereços em tempo de compilação, de carga e de execução."
    },
    {
      "id": "slide-25",
      "eyebrow": "A cadeia completa, segundo o Silberschatz",
      "title": "A cadeia completa, segundo o Silberschatz",
      "lead": "",
      "note": "Silberschatz (seção 8.1.2, Figura 8.3): um programa de usuário passa por várias etapas antes de ser executado, e em cada uma os endereços podem ser representados de formas diferentes: no código-fonte são simbólicos; o compilador os vincula a endereços relocáveis (por exemplo, “14 bytes a partir do início do módulo”); o linkage editor ou o carregador os vincula a endereços absolutos. A figura junta tudo o que vimos: compilador ou montador, linkage editor (o nome antigo do ligador), carregador e vinculação dinâmica. Peça que os alunos apontem, na figura, onde entra cada ferramenta da aula."
    },
    {
      "id": "slide-26",
      "eyebrow": "Carga dinâmica: só entra na RAM o que é chamado",
      "title": "Carga dinâmica: só entra na RAM o que é chamado",
      "lead": "",
      "note": "Silberschatz (seção 8.1.4): com a carga dinâmica, uma rotina só é carregada quando é chamada. As rotinas ficam em disco num formato de carga relocável; o programa principal é carregado e executado. Quando uma rotina precisa de outra, verifica se ela já está na memória; se não estiver, o carregador de vinculação relocável a carrega e atualiza as tabelas de endereços. A vantagem: rotinas raramente usadas, como as de tratamento de erros, nunca ocupam memória se não forem chamadas. Clique uma vez para simular a chamada de trataErro(), que “sobe” do disco para a RAM; clique de novo para a conclusão. Os nomes das rotinas são exemplos."
    },
    {
      "id": "slide-27",
      "eyebrow": "O programa compilou… e deu a resposta errada",
      "title": "O programa compilou… e deu a resposta errada",
      "lead": "",
      "note": "Silberschatz (seção 2.8) define depuração como a atividade de encontrar e corrigir erros em um sistema, de hardware ou de software, e inclui até problemas de desempenho. Na seção 2.3.3 ele define o depurador como um programa do sistema projetado para ajudar o programador a encontrar e corrigir erros, ou bugs. Pergunte: quem já tentou achar um erro enchendo o código de printf? O depurador faz isso de forma organizada: para o programa onde você quiser e mostra o valor de cada variável."
    },
    {
      "id": "slide-28",
      "eyebrow": "As ferramentas do detetive",
      "title": "As ferramentas do detetive",
      "lead": "",
      "note": "Recursos comuns aos depuradores (gdb no Linux, o depurador do Visual Studio e do VS Code, o pdb do Python). A opção -g do gcc grava no executável as informações de depuração (nomes de variáveis e números de linha); Silberschatz (seção 18.6.3) lembra que o formato ELF permite acrescentar essas seções extras sem atrapalhar o carregador. Nos IDEs, os mesmos recursos aparecem como botões: o ponto vermelho é o breakpoint, as setas são passo a passo. A simulação do próximo slide usa exatamente esses comandos."
    },
    {
      "id": "slide-29",
      "eyebrow": "Depurando linha a linha com o gdb",
      "title": "Depurando linha a linha com o gdb",
      "lead": "",
      "note": "Simulação de uma sessão real do gdb, com os valores obtidos ao rodar este programa (compilado com gcc -g). Comandos: break 6 (ponto de parada na linha 6) e run. Clique 1: o programa para na linha 6, antes de executá-la; print i e print soma mostram 0 e 0. Clique 2: next executa a linha 6 e para na 7. Clique 3: continue roda até o ponto de parada de novo; agora i vale 1 e soma ainda vale 0. Clique 4: next executa soma += i, e soma passa a 1. A faixa amarela marca a próxima linha a ser executada. Desafio para a turma: que valor soma terá ao fim do laço? (10.) E se o enunciado pedisse a soma de 0 a 5, qual seria o bug? (A condição deveria ser i &lt;= 5.)"
    },
    {
      "id": "slide-30",
      "eyebrow": "Quando quem falha é o processo… ou o núcleo",
      "title": "Quando quem falha é o processo… ou o núcleo",
      "lead": "",
      "note": "Silberschatz (seção 2.8.1): quando um processo falha, o SO grava a informação em log e pode gerar um despejo do núcleo (core dump), uma captura da memória do processo, que depois é examinada no depurador. Quando o núcleo falha (um “desastre”), o estado da memória é salvo num despejo de desastre, numa área de disco reservada e sem sistema de arquivos, porque o próprio sistema de arquivos pode estar comprometido. Seção 2.8.2: problemas de desempenho também são bugs, e o SO precisa medir e exibir o comportamento do sistema. Seção 2.8.3: o DTrace instala sondas no sistema em produção, no núcleo e nos processos. Maziero (seção 32.4) cita depuradores de memória, como o Valgrind, que executam o programa numa máquina virtual de processo e analisam cada acesso à memória."
    },
    {
      "id": "slide-31",
      "eyebrow": "As ferramentas lado a lado",
      "title": "As ferramentas lado a lado",
      "lead": "",
      "note": "Tabela-síntese para revisar a aula. A sequência das linhas segue a vida do programa. Peça que a turma complete oralmente a coluna “Exemplo” com ferramentas que já usaram: o botão “Run” de um IDE costuma chamar compilador, ligador e carregador de uma vez. Os exemplos são ferramentas comuns no Linux e no Windows (link.exe é o ligador do Visual Studio)."
    },
    {
      "id": "slide-32",
      "eyebrow": "A aula em um só olhar",
      "title": "A aula em um só olhar",
      "lead": "",
      "note": "Mapa mental de síntese. Peça que os alunos acrescentem, em cada ramo, uma ferramenta que já usaram: o compilador do C ou do Java, o interpretador do Python, um erro de “falta DLL” (ligação dinâmica), o clique duplo num programa (carregador) e o botão de depurar do IDE."
    },
    {
      "id": "slide-33",
      "eyebrow": "Verifique seu aprendizado",
      "title": "Verifique seu aprendizado",
      "lead": "",
      "note": "Leia cada pergunta, dê 30 segundos para a turma responder e clique para revelar a resposta. Cada clique revela uma resposta, na ordem 1 a 4. Objetivos verificados: diferenciar, explicar e comparar."
    },
    {
      "id": "slide-34",
      "eyebrow": "Qual ferramenta está em ação?",
      "title": "Qual ferramenta está em ação?",
      "lead": "",
      "note": "Atividade de associação: leia cada situação, deixe a turma responder e clique para revelar. Cada clique revela uma resposta, que entra deslizando da esquerda. O caso do jogo é uma aplicação da ideia de carga dinâmica (Silberschatz 8.1.4) num exemplo do dia a dia. Objetivos verificados: diferenciar e explicar."
    },
    {
      "id": "slide-35",
      "eyebrow": "Mão na massa: siga o programa pela cadeia",
      "title": "Mão na massa: siga o programa pela cadeia",
      "lead": "",
      "note": "Laboratório em Linux (ou WSL no Windows). Respostas esperadas: 1) printf aparece como U (indefinido): está na biblioteca C e será resolvido pelo ligador; main é T e soma é B. 2) O estático fica dezenas de vezes maior (na preparação da aula: 15,6 KB contra 767 KB), porque leva a libc dentro. 3) Aparece libc.so.6; quem a traz é o ligador dinâmico (ld-linux.so), chamado no início da execução, como descreve Silberschatz 18.6.3.2. 4) No início da linha 6, soma vale 0, 0 e 1 nas três primeiras voltas (i = 0, 1, 2). 5) A razão varia com a máquina; na preparação da aula deu cerca de 25 vezes. Objetivos verificados: descrever, comparar e aplicar."
    },
    {
      "id": "slide-36",
      "eyebrow": "O que levar desta aula",
      "title": "O que levar desta aula",
      "lead": "",
      "note": "Recapitule os cinco pontos pedindo que um aluno explique cada um com as próprias palavras. Volte à situação-problema: agora a turma consegue explicar de onde veio o printf que ninguém escreveu? (Da biblioteca C, trazida pelo ligador e carregada na memória junto com o programa.)"
    },
    {
      "id": "referencias",
      "eyebrow": "Referências",
      "title": "Referências",
      "lead": "",
      "note": "As figuras reproduzidas nos slides são dos próprios livros: Tanenbaum (Figura 1.30) e Silberschatz (Figuras 8.3 e 18.6). As listagens de código vêm de Maziero (seção 15.4). As medições de tempo e de tamanho de executável e as saídas de terminal (nm, ldd, gdb) foram obtidas num computador Linux durante a preparação da aula; os valores variam de máquina para máquina."
    }
  ]
};
