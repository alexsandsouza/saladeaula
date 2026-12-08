import type {Lesson} from './lessons';
export const oc346:Lesson={
  "id": "oc346",
  "oc": 346,
  "subject": "Sistemas Operacionais",
  "title": "Concorrência em Sistemas Monoprogramáveis e Multiprogramáveis",
  "duration": "100 min",
  "slides": [
    {
      "id": "intro",
      "eyebrow": "Sistemas Operacionais: Concorrência em sistemas mono e multiprogramáveis",
      "title": "Sistemas Operacionais: Concorrência em sistemas mono e multiprogramáveis",
      "lead": "",
      "note": "Boas-vindas. Hoje a pergunta da aula é: se o processador executa uma instrução de cada vez, como o computador dá conta de vários programas “ao mesmo tempo”? A resposta é a concorrência, princípio básico dos sistemas multiprogramáveis. A ilustração mostra a CPU no centro e um marcador que passa de programa em programa. Duração sugerida: 2 aulas de 50 minutos. Livro-base: Machado e Maia, Arquitetura de Sistemas Operacionais, Capítulo 3, seções 3.1 e 3.2."
    },
    {
      "id": "slide-02",
      "eyebrow": "Conteúdo Programático",
      "title": "Conteúdo Programático",
      "lead": "",
      "note": "Apresente o caminho da aula: primeiro o conceito de concorrência; depois o problema dos sistemas monoprogramáveis (CPU ociosa); em seguida a solução multiprogramável e os números que mostram o ganho; por fim, a visão de processos, o tempo compartilhado e a diferença entre concorrência e paralelismo."
    },
    {
      "id": "slide-03",
      "eyebrow": "Objetivos de aprendizagem",
      "title": "Objetivos de aprendizagem",
      "lead": "",
      "note": "Objetivos escritos com verbos da taxonomia de Bloom. O objetivo “calcular” é trabalhado com as Tabelas 3.1 e 3.3 de Machado e Maia e com a fórmula de Tanenbaum na atividade de fixação 3."
    },
    {
      "id": "slide-04",
      "eyebrow": "Onde paramos",
      "title": "Onde paramos",
      "lead": "",
      "note": "Retomada rápida da Aula 05: o carregador transforma o executável em processo. Pergunte: quantos programas vocês têm abertos agora no celular ou no notebook? E quantos processadores? O descompasso entre esses dois números é o tema da aula."
    },
    {
      "id": "slide-05",
      "eyebrow": "Abra o Gerenciador de Tarefas…",
      "title": "Abra o Gerenciador de Tarefas…",
      "lead": "",
      "note": "Peça que os alunos abram o Gerenciador de Tarefas (Windows) ou o Monitor de Atividade/top (macOS e Linux) e contem os processos e os núcleos. Colete hipóteses e revele os três cartões, um por clique. As três estão certas e se completam: a CPU é muito mais rápida que a E/S, a maioria dos processos passa o tempo esperando, e o SO reveza a CPU entre quem está pronto. Esse revezamento é a concorrência."
    },
    {
      "id": "slide-06",
      "eyebrow": "O que é concorrência",
      "title": "O que é concorrência",
      "lead": "",
      "note": "Machado e Maia (seção 3.1): sistemas operacionais podem ser vistos como um conjunto de rotinas executadas de forma concorrente e ordenada (citando Pinkert, 1990). A possibilidade de o processador executar instruções ao mesmo tempo que outras operações, como as de E/S, permite que diversas tarefas sejam executadas concorrentemente. O conceito de concorrência é o princípio básico para o projeto e a implementação dos sistemas multiprogramáveis. Os mecanismos que tornam isso possível (interrupções, exceções, buffering, spooling e reentrância) são o assunto da próxima aula, a OC 347."
    },
    {
      "id": "slide-07",
      "eyebrow": "Programa é a receita; tarefa é cozinhar",
      "title": "Programa é a receita; tarefa é cozinhar",
      "lead": "",
      "note": "Maziero (seção 4.2): programa é um conceito estático, sem estado interno; tarefa é a execução sequencial das instruções de um programa, um conceito dinâmico, com estado bem definido a cada instante (valores das variáveis e posição da execução). A analogia do livro: o programa é a receita de torta no livro de receitas; a tarefa é a ação de executar a receita; a cozinheira é o processador, que a cada momento está num passo da receita. Pergunte: uma cozinheira consegue fazer três pratos ao mesmo tempo? Consegue, se alternar entre eles enquanto um está no forno. É exatamente a ideia da multiprogramação."
    },
    {
      "id": "slide-08",
      "eyebrow": "Uma fila, um caixa, um cliente de cada vez",
      "title": "Uma fila, um caixa, um cliente de cada vez",
      "lead": "",
      "note": "Analogia para abrir a parte dos sistemas monoprogramáveis: num supermercado com regra de atender um cliente por vez até o fim, se o cliente sai para buscar a carteira, o caixa fica parado e a fila inteira espera. Pergunte: o que vocês fariam no lugar do gerente? (Atender o próximo enquanto o primeiro não volta.) Essa é a ideia que vai levar à multiprogramação."
    },
    {
      "id": "slide-09",
      "eyebrow": "Monoprogramável: um programa por vez",
      "title": "Monoprogramável: um programa por vez",
      "lead": "",
      "note": "Machado e Maia (seção 3.2): os sistemas multiprogramáveis surgiram das limitações dos monoprogramáveis, nos quais processador, memória e dispositivos de E/S eram usados de maneira pouco eficiente e recursos de alto custo ficavam ociosos por longos períodos. Somente um programa está em execução por vez, e o processador fica dedicado exclusivamente a ele. Um programa que não ocupa toda a memória deixa áreas livres sem uso. Maziero (seção 4.3.1) descreve os primeiros sistemas, nos anos 1940: cada programa era carregado, executado até o fim e só então o próximo começava, com um operador humano coordenando tudo. Exemplos de sistemas monotarefa: o MS-DOS e muitos sistemas embarcados simples."
    },
    {
      "id": "slide-10",
      "eyebrow": "A mesma leitura de disco nos dois sistemas",
      "title": "A mesma leitura de disco nos dois sistemas",
      "lead": "",
      "note": "Figura 3.1 de Machado e Maia. Em (a), sistema monoprogramável: enquanto uma leitura em disco é realizada, o processador permanece ocioso (o trecho “livre”). Em (b), sistema multiprogramável: quando o programa 1 pede E/S, o processador passa a executar o programa 2; quando a E/S termina, o programa 1 volta. A UCP (unidade central de processamento) fica menos tempo ociosa. Peça que os alunos digam, olhando a figura, qual linha do tempo termina o trabalho antes. Clique duas vezes para revelar a leitura de cada lado."
    },
    {
      "id": "slide-11",
      "eyebrow": "Quanto a CPU realmente trabalha?",
      "title": "Quanto a CPU realmente trabalha?",
      "lead": "",
      "note": "Tabela 3.1 de Machado e Maia (exemplo citado de Stallings, 1997): um programa lê registros de um arquivo e executa, em média, 100 instruções por registro. A leitura leva 0,0015 s; a execução, 0,0001 s. O livro calcula a utilização da CPU como 0,0001 / 0,0015 = 0,066, ou 6,6%, e diz que o processador gasta cerca de 93% do tempo esperando o dispositivo de E/S. Na barra, o pedaço azul é a CPU trabalhando e o cinza é a espera. Pergunte: se a CPU fica parada 93% do tempo, o que poderíamos fazer com esse tempo? (Executar outros programas.)"
    },
    {
      "id": "slide-12",
      "eyebrow": "O monitor: o avô do sistema operacional",
      "title": "O monitor: o avô do sistema operacional",
      "lead": "",
      "note": "Maziero (seção 4.3.2): quando a carga e descarga manual de programas pelo operador passou a tomar mais tempo que o processamento, criou-se um programa monitor, carregado no início da operação, que executava em ciclo os cinco passos sobre uma fila de programas no disco. Ele também oferecia uma biblioteca de funções de acesso aos dispositivos. Por isso é considerado o precursor dos sistemas operacionais. Mas continuava monotarefa: no passo 4, se o programa esperasse uma fita magnética, o processador podia ficar parado por minutos (seção 4.3.3). Esse é o gancho para a multiprogramação."
    },
    {
      "id": "slide-13",
      "eyebrow": "O advogado com vários clientes",
      "title": "O advogado com vários clientes",
      "lead": "",
      "note": "Analogia do próprio Silberschatz (seção 1.4): um advogado não trabalha para um cliente de cada vez. Enquanto um caso aguarda julgamento ou documentos, ele trabalha em outro; com clientes suficientes, nunca fica ocioso por falta de trabalho. (O livro ainda brinca que advogados ociosos tendem a virar políticos.) Volte à analogia do caixa do supermercado: a solução do gerente é a mesma."
    },
    {
      "id": "slide-14",
      "eyebrow": "Multiprogramável: vários programas se revezam",
      "title": "Multiprogramável: vários programas se revezam",
      "lead": "",
      "note": "Machado e Maia (seção 3.2): nos sistemas multiprogramáveis, vários programas ficam residentes na memória, concorrendo pelo processador; quando um solicita E/S, outro pode usar a CPU, que fica menos tempo ociosa, e a memória é usada de forma mais eficiente. Também é possível compartilhar dispositivos de E/S, como impressoras e discos, entre vários aplicativos. Silberschatz (seção 1.4, Figura 1.9): o SO mantém vários jobs na memória; quando o job em execução tem de esperar, a CPU passa para outro; contanto que pelo menos um job tenha de ser executado, a CPU nunca fica ociosa."
    },
    {
      "id": "slide-15",
      "eyebrow": "Sair da vez sem perder o lugar",
      "title": "Sair da vez sem perder o lugar",
      "lead": "",
      "note": "Machado e Maia (seção 3.2): a utilização concorrente da UCP deve ser implementada de modo que, quando um programa perde o processador e depois retorna, seu estado seja idêntico ao do momento em que foi interrompido; ele continua exatamente na instrução seguinte, como se nada tivesse acontecido. Em sistemas de tempo compartilhado, isso dá a impressão de que o computador está inteiramente dedicado ao usuário. Tanenbaum (seção 2.1.1) explica o mesmo com o contador de programa: há um só contador físico; quando o processo sai da CPU, o valor é salvo no contador de programa lógico do processo, na memória, e recarregado quando ele volta. Os valores dos registradores no slide são ilustrativos. Esse “contexto” será estudado em detalhe na OC 351."
    },
    {
      "id": "slide-16",
      "eyebrow": "Três programas: em fila ou se revezando",
      "title": "Três programas: em fila ou se revezando",
      "lead": "",
      "note": "Simulação baseada no exemplo de Machado e Maia (Tabelas 3.2 e 3.3, citando Stallings, 1997). Prog1 usa muito a CPU e quase não faz E/S (5 min); Prog2 faz muita E/S no terminal (15 min); Prog3 faz muita E/S no disco e na impressora (10 min). Na monoprogramação, um espera o outro: 30 minutos no total. Na multiprogramação, enquanto um faz E/S, outro usa a CPU, e os três terminam em 15 minutos. A distribuição exata dos blocos na parte de baixo é ilustrativa; os totais (30 e 15 minutos) são os do livro. Clique duas vezes para revelar os totais."
    },
    {
      "id": "slide-17",
      "eyebrow": "O perfil dos três programas",
      "title": "O perfil dos três programas",
      "lead": "",
      "note": "Tabela 3.2 de Machado e Maia: o Prog1 praticamente não faz E/S, ao contrário do Prog2 e do Prog3. Pergunte: num dia de trabalho, que programas seus se parecem com o Prog1 (cálculo pesado, como renderizar vídeo) e com o Prog2 (interativo, como um editor de texto, que passa a maior parte do tempo esperando você digitar)? Essa diferença de perfil é o que torna a multiprogramação tão vantajosa."
    },
    {
      "id": "slide-18",
      "eyebrow": "Monoprogramação × multiprogramação em números",
      "title": "Monoprogramação × multiprogramação em números",
      "lead": "",
      "note": "Valores da Tabela 3.3 de Machado e Maia: utilização da UCP de 17% para 33%; da memória, de 30% para 67%; do disco e da impressora, de 33% para 67%; tempo total de 30 para 15 minutos; throughput (vazão) de 6 para 12 programas por hora. Em todas as linhas, a multiprogramação praticamente dobra o aproveitamento. Escala: 8 px por ponto percentual. Pergunte: por que a CPU continua longe de 100% mesmo na multiprogramação? (Porque Prog2 e Prog3 passam a maior parte do tempo em E/S; com mais programas na memória, o uso subiria, como mostra o gráfico do Tanenbaum adiante.)"
    },
    {
      "id": "slide-19",
      "eyebrow": "Pseudoparalelismo: a ilusão de simultaneidade",
      "title": "Pseudoparalelismo: a ilusão de simultaneidade",
      "lead": "",
      "note": "Tanenbaum (seção 2.1.1, Figura 2.1): conceitualmente, cada processo tem sua própria CPU virtual; na verdade, a CPU real troca a todo momento de processo em processo. É mais fácil pensar numa coleção de processos executando em (pseudo)paralelo do que acompanhar as trocas; esse mecanismo de trocas rápidas é a multiprogramação. Em (a), um único contador de programa percorre A, B, C e D; em (b), o modelo mental de quatro processos independentes, cada um com seu contador de programa lógico; em (c), num intervalo longo todos progrediram, mas em cada instante apenas um estava ativo. Cuidado citado pelo livro: como a velocidade de cada processo não é uniforme nem reproduzível, programas não devem depender de suposições sobre o tempo (o exemplo do áudio que sai de sincronia com o vídeo)."
    },
    {
      "id": "slide-20",
      "eyebrow": "Quantos programas na memória para ocupar a CPU?",
      "title": "Quantos programas na memória para ocupar a CPU?",
      "lead": "",
      "note": "Tanenbaum (seção 2.1.7): suponha que um processo passe uma fração p do tempo esperando E/S. Com n processos na memória, a chance de todos estarem esperando ao mesmo tempo (CPU ociosa) é p elevado a n, e a utilização da CPU é 1 − p elevado a n. O número n é o grau de multiprogramação. As curvas foram calculadas com essa fórmula, para p = 0,2, 0,5 e 0,8, reproduzindo a ideia da Figura 2.6 do livro. Conclusão do livro: se os processos passam 80% do tempo esperando E/S, é preciso ter pelo menos 10 na memória para a CPU desperdiçar menos de 10%. Exemplos de valores: p = 0,8 e n = 1 dá 20%; n = 5 dá 67%; n = 10 dá 89%. O livro alerta que o modelo é aproximado, pois supõe processos independentes. A linha tracejada marca 90%."
    },
    {
      "id": "slide-21",
      "eyebrow": "Tempo compartilhado: a vez também acaba no relógio",
      "title": "Tempo compartilhado: a vez também acaba no relógio",
      "lead": "",
      "note": "Silberschatz (seção 1.4): o tempo compartilhado (ou multitarefa) é uma extensão lógica da multiprogramação. A CPU alterna entre os jobs com tanta frequência que os usuários podem interagir com cada programa; o tempo de resposta deve ser curto, normalmente menos de um segundo, e cada usuário tem a impressão de ter o computador só para si. Maziero (seção 4.3.4) explica o mecanismo: cada tarefa recebe uma fatia de tempo de processador, o quantum; ao final dela, a tarefa perde o processador e volta à fila, mesmo sem ter pedido E/S. Isso impede que um programa em laço infinito monopolize a CPU. O escalonamento circular será aprofundado nas OCs 359 e 360."
    },
    {
      "id": "slide-22",
      "eyebrow": "Concorrência × paralelismo",
      "title": "Concorrência × paralelismo",
      "lead": "",
      "note": "Silberschatz (seção 4.2, Figuras 4.3 e 4.4, recriadas e animadas aqui): num sistema com um único núcleo, concorrência significa que a execução das tarefas é intercalada ao longo do tempo, pois o núcleo executa apenas uma de cada vez. Num sistema com vários núcleos, as tarefas podem ser executadas em paralelo, cada uma num núcleo. O livro resume: um sistema é paralelo quando executa mais de uma tarefa simultaneamente; um sistema concorrente permite que todas as tarefas progridam. Logo, é possível ter concorrência sem paralelismo, como em todos os sistemas multiprogramáveis de um só processador que estudamos hoje. Nos dois diagramas, a mesma quantidade de blocos aparece; com dois núcleos, o trabalho cabe na metade do tempo."
    },
    {
      "id": "slide-23",
      "eyebrow": "O que torna a concorrência possível",
      "title": "O que torna a concorrência possível",
      "lead": "",
      "note": "Machado e Maia (seção 3.1) anunciam os mecanismos, técnicas e dispositivos que possibilitam a concorrência: interrupções e exceções, operações de E/S, buffering, spooling e reentrância. Eles formam a OC 347 do plano de ensino. Use este slide como antecipação: peça que a turma levante hipóteses sobre como cada um ajuda a CPU a não ficar parada. A interrupção, por exemplo, é o mecanismo que permite ao SO saber que a E/S de um programa terminou e que ele pode voltar à fila."
    },
    {
      "id": "slide-24",
      "eyebrow": "Mono × multiprogramável lado a lado",
      "title": "Mono × multiprogramável lado a lado",
      "lead": "",
      "note": "Tabela-síntese a partir de Machado e Maia (seções 1.5 e 3.2) e Maziero (seção 4.3). Destaque a linha da complexidade: a multiprogramação exige que o SO salve e restaure o estado de cada programa, proteja a memória de um programa contra o outro e decida quem usa a CPU. É por isso que os próximos objetos de conhecimento tratam de processos, threads, sincronização e escalonamento. Os exemplos de sistemas são ilustrativos."
    },
    {
      "id": "slide-25",
      "eyebrow": "A aula em um só olhar",
      "title": "A aula em um só olhar",
      "lead": "",
      "note": "Mapa mental de síntese. Peça que os alunos acrescentem, em cada folha, um exemplo próprio: um sistema monotarefa que conhecem (uma calculadora, um micro-ondas), uma situação de revezamento no celular, um número que lembrem da aula e a diferença entre concorrência e paralelismo dita com as próprias palavras."
    },
    {
      "id": "slide-26",
      "eyebrow": "Verifique seu aprendizado",
      "title": "Verifique seu aprendizado",
      "lead": "",
      "note": "Leia cada pergunta, dê 30 segundos para a turma responder e clique para revelar a resposta. Cada clique revela uma resposta, na ordem 1 a 4. Objetivos verificados: definir, comparar, explicar e diferenciar."
    },
    {
      "id": "slide-27",
      "eyebrow": "Qual conceito explica cada situação?",
      "title": "Qual conceito explica cada situação?",
      "lead": "",
      "note": "Atividade de associação: leia cada situação, deixe a turma responder e clique para revelar. Cada clique revela uma resposta, que entra deslizando da esquerda. As situações são exemplos do dia a dia criados para a atividade. Objetivos verificados: comparar, explicar e diferenciar."
    },
    {
      "id": "slide-28",
      "eyebrow": "Calcule e justifique",
      "title": "Calcule e justifique",
      "lead": "",
      "note": "Respostas esperadas. 1) Pelo método da Tabela 3.1 de Machado e Maia: 0,0001 / 0,0009 ≈ 0,111, ou cerca de 11%; a CPU passa quase 90% do tempo esperando. 2) Pela fórmula de Tanenbaum (seção 2.1.7): 1 − 0,6³ = 1 − 0,216 = 0,784, ou 78,4%. 3) 0,6⁴ = 0,1296 (uso de 87%) e 0,6⁵ = 0,0778 (uso de 92,2%): são necessários 5 processos. 4) Os perfis se completam: Prog1 usa muito a CPU e quase não faz E/S, enquanto Prog2 e Prog3 passam a maior parte do tempo em E/S (terminal, disco e impressora); enquanto um espera, outro usa a CPU, e os periféricos também trabalham ao mesmo tempo. Objetivo verificado: calcular."
    },
    {
      "id": "slide-29",
      "eyebrow": "O que levar desta aula",
      "title": "O que levar desta aula",
      "lead": "",
      "note": "Recapitule os cinco pontos pedindo que um aluno explique cada um com as próprias palavras. Volte à situação-problema: agora a turma consegue explicar como poucos núcleos atendem centenas de processos? (A maioria está esperando E/S ou eventos; o SO reveza a CPU entre os prontos, salvando o estado de cada um; com vários núcleos, parte disso ocorre em paralelo.)"
    },
    {
      "id": "referencias",
      "eyebrow": "Referências",
      "title": "Referências",
      "lead": "",
      "note": "As figuras reproduzidas nos slides são dos próprios livros: Machado e Maia (Figura 3.1) e Tanenbaum (Figura 2.1). As Figuras 4.3 e 4.4 de Silberschatz foram recriadas e animadas. Os números das Tabelas 3.1 a 3.3 são de Machado e Maia (que citam Stallings, 1997). As curvas de uso da CPU foram calculadas com a fórmula de Tanenbaum (seção 2.1.7)."
    }
  ]
};
