<div align="center">

<img src="docs/assets/sala-banner.svg" alt="Sala de Aula - FAROL Interactive Learning Experience" width="100%">

[![Versão](https://img.shields.io/badge/versão-2.2.0-2563eb?style=flat-square)](package.json)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Portal-0f766e?style=flat-square&logo=github)](https://alexsandsouza.github.io/saladeaula/)
[![Publicação](https://github.com/alexsandsouza/saladeaula/actions/workflows/deploy.yml/badge.svg)](https://github.com/alexsandsouza/saladeaula/actions/workflows/deploy.yml)
![Visualizações do README](https://visitor-badge.laobi.icu/badge?page_id=alexsandsouza.saladeaula&left_text=Visitas&left_color=%23555555&right_color=%232563eb)

**Aprender, experimentar, refletir e aplicar.**

[**Acessar plataforma**](https://alexsandsouza.github.io/saladeaula/) · [**Método FAROL**](https://alexsandsouza.github.io/metodofarol/) · [**Histórico técnico**](docs/historico.md)

</div>

## Visão geral

**Sala de Aula** é um ambiente digital de aprendizagem desenvolvido pelo Prof. Alexsand Farias para apresentações universitárias interativas. Combina design instrucional, andragogia e aprendizagem ativa com recursos visuais e experimentação computacional, inspirado no Método FAROL - Formação e Aprendizagem com Recursos Orientados por IA.

| 4 aulas publicadas no código | 133 slides | 31 OCs previstos | 6 unidades curriculares |
| :---: | :---: | :---: | :---: |

> A interface exige autenticação do professor. O repositório e os arquivos estáticos do GitHub Pages permanecem públicos.

## Experiência educacional

| Recurso | Finalidade |
| :--- | :--- |
| 🎓 **Modo apresentação** | Tela cheia, navegação por teclado e ajuste à área disponível. |
| 📖 **Modo estudo** | Busca de slides e consulta aos conteúdos. |
| 🧭 **Mapas mentais** | Exploração navegável dos objetos de conhecimento. |
| 🧪 **Laboratórios** | Simulações de CPU, pipeline, cache e outros conceitos das aulas. |
| 🧠 **Revisão** | Flashcards, questões e recuperação ativa de conhecimento. |
| 📝 **Anotações e favoritos** | Organização local dos materiais pelo professor. |
| ⏱️ **Cronômetro** | Controle de tempo de atividades na central docente. |
| 🌗 **Design responsivo** | Temas claro e escuro e menu recolhível. |

## Conteúdo curricular

Disciplina inicial: **Sistemas Operacionais**, com organização por unidades e objetos de conhecimento do PPC 2026.

| OC | Aula | Slides |
| :---: | :--- | ---: |
| 341 | Conceitos iniciais, história e função dos sistemas operacionais | 29 |
| 342 | Tipos de sistemas operacionais | 39 |
| 343 | Hardware, software e memória | 32 |
| 344 | Entrada e saída, barramento e pipelining | 33 |
| | **Total** | **133** |

Os demais objetos de conhecimento estão previstos no currículo e serão incorporados conforme os materiais forem preparados.

## OC 341 — PowerPoint original

A Aula 01 abre, por padrão, no modo **PowerPoint original**, com os 29 slides do arquivo fornecido pelo professor, renderizados em 58 quadros WebP. Os quadros preservam a composição visual, textos, tabelas, figuras e referências; os grupos de revelação são avançados por clique ou teclado. Efeitos contínuos do PowerPoint são representados por etapas, não pela animação nativa.

A opção **Versão FAROL** mantém os componentes educacionais interativos anteriores separados do original. Os demais objetos de conhecimento não foram modificados.

O manifesto e os quadros estão em `public/oc341-original/`. A identidade SHA-256 do arquivo-fonte é registrada no manifesto. O GitHub Pages serve esses arquivos estáticos publicamente; as notas do apresentador e o arquivo PPTX não foram publicados.

## Método FAROL

A estrutura pedagógica proposta conecta seis momentos de aprendizagem:

```mermaid
flowchart LR
    A[Contextualizar] --> B[Compreender]
    B --> C[Experimentar]
    C --> D[Aplicar]
    D --> E[Refletir]
    E --> F[Consolidar]
```

A proposta utiliza analogias, explicações contextualizadas, gráficos, infográficos, mapas conceituais, atividades e simulações manipuláveis. Os recursos são escolhidos de acordo com a finalidade pedagógica, evitando excesso de estímulos.

## Tecnologias

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)

</div>

```mermaid
flowchart TD
    U[Professor] --> A[Interface React]
    A --> B[Firebase Authentication]
    B --> A
    A --> C[Central FAROL]
    A --> D[Conteúdos e componentes didáticos]
    C --> E[Armazenamento local]
    D --> F[Simulações e recursos visuais]
```

## Executar localmente

Requisito: Node.js 22 e npm.

```bash
git clone https://github.com/alexsandsouza/saladeaula.git
cd saladeaula
npm install
npm run dev
```

```bash
npm test
npm run build
npm run preview
```

O GitHub Actions executa testes unitários, compilação e validação em Chromium antes da publicação. O teste de navegador local usa respostas de autenticação simuladas exclusivamente no ambiente de testes; a produção requer a conta autorizada.

Para reproduzir o teste de navegador conforme o workflow, consulte [deploy.yml](.github/workflows/deploy.yml).

## Organização do projeto

| Caminho | Responsabilidade |
| :--- | :--- |
| `src/content/` | Currículo e conteúdo das aulas |
| `src/components/` | Componentes e recursos didáticos |
| `src/AuthGate.tsx` | Autenticação e autorização na interface |
| `src/auth-config.ts` | Configuração Web do Firebase |
| `src/farol.css` | Design system e central docente |
| `tests/` | Testes unitários e de navegador |
| `docs/` | Documentação e identidade visual |
| `.github/workflows/` | Integração e publicação contínuas |

## Segurança e privacidade

- A autenticação Firebase utiliza e-mail e senha, sessão por aba e autorização de um UID específico na interface.
- Não há cadastro público na interface nem senhas armazenadas no código.
- Os arquivos estáticos e o código-fonte continuam públicos. Não utilizar esta hospedagem para material confidencial.
- Notas, favoritos e última posição são armazenados localmente, sem sincronização nem criptografia.
- Para configurar a autenticação em outro projeto, consulte o [histórico técnico](docs/historico.md#login-exclusivo-no-github-pages).

## FAROL Visual Learning Engine 2.1

Piloto da aula OC 341 (29 slides): identidade visual própria inspirada em apresentações interativas, camadas clicáveis, mapas conceituais exploráveis, cartões de conceitos, fluxo de execução por etapas, marcos históricos selecionáveis, revelação individual e autoavaliação de conceitos. Preserva textos, referências, sequência original e simulações existentes. Os 104 slides das outras três aulas permanecem inalterados. Sem dependências adicionais. Os componentes estão em `src/components/VisualLearning.tsx` e os estilos em `src/visual-learning.css`. O progresso dos desafios é temporário, não constitui nota acadêmica. Os testes de navegador incluem as novas interações e a regressão das quatro aulas. Não inclui nesta versão arrastar e soltar, 3D ou reconstrução individual de todas as ilustrações.

## Roadmap

- [x] Currículo inicial e quatro aulas interativas
- [x] Login Firebase e controle de sessão
- [x] Design system 2.0 e central de ferramentas FAROL
- [ ] 2.1 - Ampliação da biblioteca de componentes educacionais
- [ ] 2.2 - Laboratórios avançados e visualização 3D
- [ ] 2.3 - Aprendizagem ativa e revisão ampliada
- [ ] 2.4 - Assistência pedagógica com inteligência artificial

A evolução é incremental, seguindo os princípios do [SPECTION](https://github.com/alexsandsouza/spection) e evitando dependências desnecessárias.

## Autoria

**Prof. Alexsand Farias** - professor universitário, desenvolvedor de software e autor do Método FAROL.

[GitHub](https://github.com/alexsandsouza) · [Método FAROL](https://alexsandsouza.github.io/metodofarol/)

O acesso público ao repositório não implica licença de reutilização. As referências bibliográficas e créditos de materiais de terceiros devem ser respeitados.

---

<div align="center">

**Sala de Aula · Tecnologia a serviço da aprendizagem**

</div>
