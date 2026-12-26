# AGENTS.md

## Sobre o projeto

`cursodev-ia` é um projeto de aprendizado de desenvolvimento web com IA.
Ele serve para praticar, passo a passo, os fundamentos e o fluxo de um
projeto real: código, Git, GitHub e um framework web moderno.

## Princípios de trabalho

- **Simplicidade acima de tudo**: implementar o mínimo de código, de
  arquivos e de dependências necessário para cumprir o pedido.
- Trabalhar estritamente dentro do escopo solicitado: não alterar
  conteúdo, comportamento, visual ou estrutura fora do que foi pedido.
- Não introduzir linguagens, frameworks, bibliotecas, abstrações ou
  serviços (principalmente pagos ou com cota limitada) sem necessidade
  real ou pedido explícito.
- Seguir os padrões e as convenções que já existem no código e as
  convenções oficiais atuais do framework em uso. Por exemplo, no
  Next.js, preferir Server Components e usar Client Components apenas
  quando houver interatividade no navegador.
- Verificar cada alteração com os comandos de teste/build disponíveis
  no projeto antes de considerá-la concluída.

## Testes

- Toda rota precisa de um teste E2E em `tests/`, que acesse o servidor
  real e o banco de dados de verdade, sem mocks nem stubs.

## Fontes de verdade

Versões de dependências, scripts, estrutura de pastas e estado do
código mudam com o tempo — por isso, este arquivo não os registra.
Antes de trabalhar, consulte sempre o próprio repositório:

- `package.json` para a stack, as versões e os scripts atuais;
- o código-fonte para a estrutura e os padrões vigentes;
- o `README.md` para instruções de uso do projeto.

## Comunicação e fluxo no Git

- Idioma do projeto e da comunicação: **português (pt-BR)**.
- Registrar as alterações em commits claros e objetivos.
- Seguir o **GitHub Flow**: sempre iniciar o trabalho a partir da
  `main` atualizada, criar uma branch para a alteração, fazer push para
  o GitHub e integrar à `main` via Pull Request.
- Após o merge do Pull Request, atualizar a `main` local e apagar a
  branch de trabalho local e a remota.

## Manutenção deste arquivo

Manter neste arquivo somente orientações duráveis e genéricas, úteis
para qualquer agente em qualquer sessão. Não registrar aqui: estado
momentâneo do projeto, histórico de mudanças, listas de tarefas,
próximos passos, versões fixas de dependências ou detalhes de conteúdo
de páginas — essas informações pertencem ao código, aos commits e às
issues/PRs.
