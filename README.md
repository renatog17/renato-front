# Renato Oliveira

Página pessoal bilíngue com navegação por âncoras, mapa de tecnologias, projetos e simulações didáticas. React com JSX, Vite, Tailwind CSS 4 pelo plugin `@tailwindcss/vite`, Lucide React e Motion. O resultado do build é estático. A aplicação funciona no navegador, sem API, banco de dados ou serviços de terceiros.

## Desenvolvimento

Use Node.js 24 e npm para reproduzir o ambiente de build do Docker.

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Acesse [localhost na porta 5173](http://localhost:5173). O servidor mantém a porta fixa. Caso já esteja ocupada, confira se há outra instância do Vite em execução.

```bash
npm test
npm run build
npm run preview
```

O Vite gera `dist/`. A prévia local usa [localhost na porta 5281](http://localhost:5281), a mesma porta da publicação pelo Compose. Execute apenas um dos dois por vez.

## Publicação em VPS Ubuntu

Com Docker Engine e o plugin Docker Compose instalados, copie o projeto para a VPS e execute na raiz do projeto.

```bash
docker compose up -d --build
docker compose ps
curl -I http://127.0.0.1:5281/
```

O primeiro estágio executa `npm ci`, os testes e o build com Node.js. O estágio final usa Nginx sem privilégios, escuta na porta interna 8080 e serve somente os arquivos copiados de `dist/` para `/srv/www/`. As rotas são âncoras do HTML principal. Caminhos inexistentes retornam HTTP 404.

A configuração padrão publica a porta 5281 em todas as interfaces IPv4. Se já houver um proxy reverso na própria VPS, é possível publicar apenas em loopback e apontar o proxy para `http://127.0.0.1:5281`.

```bash
BIND_IP=127.0.0.1 docker compose up -d --build
```

O domínio e o HTTPS ficam a cargo da infraestrutura da VPS. O Nginx comprime arquivos de texto com gzip e mantém recursos versionados em `/assets/` em cache por um ano. HTML e PDFs são revalidados. Para atualizar, repita o comando de build do Compose com o mesmo endereço de publicação. Para encerrar o serviço, execute `docker compose down`.

## Manutenção do conteúdo

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/profile.js` | Nome, localização, contatos, currículos e identificadores das seções |
| `src/data/education.js` e `experiences.js` | Formação e organizações onde Renato trabalhou |
| `src/data/technologies.js` | Áreas e categorias de conhecimento |
| `src/data/projects.js` | Galeria, objetivos, funcionalidades, tecnologias e estágios |
| `src/data/experiments.js` e `interests.js` | Experimentos, propostas de pesquisa e interesses |
| `src/locales/pt.js` e `en.js` | Textos da interface e explicações em cada idioma |
| `public/resume/` | PDFs estáticos em português e inglês |

- O GitHub veio do perfil existente. Preencha `linkedin` com a URL completa e `email` com o endereço para ativar os links correspondentes. Campos em branco ficam ocultos. O componente de contato cria o link `mailto:` automaticamente.
- Os currículos de uma página foram preparados a partir das informações fornecidas. Substitua os PDFs ao atualizar os dados ou os caminhos em `profile.resume`.
- Cada experiência aceita `years` como texto e `role` como objeto com chaves `pt` e `en`. Datas e cargos desconhecidos ficam ocultos.
- Em cada projeto, use `development` para desenvolvimento, `prototype` para protótipo ou `planned` para ideia planejada. O valor `null` indica que o estágio precisa de confirmação. A lista de tecnologias do Ministério do Afeto está vazia. No bingo, apenas o QR Code e a rede local foram informados.
- No mapa, `work` identifica experiência profissional, `extra` identifica conhecimentos complementares e `study` indica estudos. A primeira versão destaca Java e Spring Boot como experiência profissional e o grupo de computação e experimentação como estudo.

## Funcionamento local

Os componentes de apresentação ficam em `src/components/`. A lógica em `src/simulations/` pode ser testada sem DOM com `npm test`.

- **CPU** — A instrução destacada é a próxima a executar. Expanda o simulador para inspecionar o contador de programa, a unidade de controle, os registradores, a ULA e a memória. O exemplo grava 8 e depois 9 no endereço `0x10`. A apresentação automática repete o programa e pausa fora da área visível. A execução ampliada para em `HLT`.
- **Compilação** — Selecione uma etapa para ver a transformação de uma expressão. O exemplo é conceitual.
- **ULA** — Altere os bits dos dois operandos e escolha entre ADD, SUB, AND, OR e XOR. Os resultados usam oito bits.
- **Ondas** — Ajuste as duas frequências para visualizar cada senoide e sua soma no intervalo de um segundo. O gráfico ilustra a composição de sinais e não valida a hipótese sobre sotaques.
- **Ternário** — Informe um inteiro de 0 a 65.535 para ver a representação em base 3 e a decomposição em potências.

Tema e idioma usam as chaves `ro-theme` e `ro-lang` do armazenamento local. A preferência por movimento reduzido desativa animações e a partida automática da CPU. As fontes variáveis são empacotadas pelo Vite. As licenças correspondentes ficam em `public/licenses/`.
# renato-front
# renato-front
