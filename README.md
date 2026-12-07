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
