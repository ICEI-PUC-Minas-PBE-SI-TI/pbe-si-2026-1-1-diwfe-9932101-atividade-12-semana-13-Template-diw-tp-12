# Trabalho Prático - Semana 13

Nesta etapa, você irá evoluir o projeto do semestre, montando um ambiente de desenvolvimento mais completo, típico de projetos profissionais. Nesse processo, vamos utilizar um **servidor backend simulado** com o JSON Server, que fornece uma APIs RESTful a partir de um arquivo JSON.

Para este projeto, além de migrarmos do JSON para o JSON Server, vamos permitir o cadastro e a alteração dos dados da entidade principal (CRUD).

## Informações Gerais

- Nome: Pedro Henrique Santos de Jesus
- Matrícula: 902884
- Proposta de projeto escolhida: Plataforma de apresentação de países e pontos turísticos famosos.
- Breve descrição sobre seu projeto: Mundo em Foco - plataforma de apresentação de países e pontos turísticos famosos de uma API local criada com JSON Server. A página inicial exibe informações resumidas de cada país e a página de detalhes mostra dados completos, como capital, moeda, idioma, melhor época para visitar, ponto turístico e tags, utilizando QueryString e URLSearchParams.


**Prints do trabalho**

<< DADOS DO DB.JSON (ENTIDADE PRINCIPAL E SECUNDÁRIA) >>

```json
{
  "paises": [
    {
      "id": 1,
      "nome": "Japão",
      "descricaoCurta": "Tradição, tecnologia e o Monte Fuji em uma das paisagens mais famosas da Ásia.",
      "descricaoCompleta": "O Japão combina cidades modernas, templos históricos, culinária marcante e paisagens naturais de grande impacto. O Monte Fuji, símbolo do país, aparece como um dos cartões-postais mais reconhecidos do mundo e representa bem a união entre natureza, espiritualidade e cultura japonesa.",
      "imagem": "assets/img/japao.jpg",
      "categoria": "Ásia",
      "capital": "Tóquio",
      "moeda": "Iene japonês",
      "idioma": "Japonês",
      "melhorEpoca": "Março a maio e setembro a novembro",
      "destaque": true,
      "pontoTuristico": "Monte Fuji",
      "tags": [
        "Monte Fuji",
        "Tecnologia",
        "Templos",
        "Cultura"
      ]
    }
  ],
  "categorias": [
    {
      "id": 1,
      "nome": "Ásia",
      "descricao": "Países com forte diversidade cultural, histórica e tecnológica."
    },
    {
      "id": 2,
      "nome": "Europa",
      "descricao": "Destinos marcados por arte, arquitetura, história e gastronomia."
    }
  ],
  "avaliacoes": [
    {
      "id": 1,
      "paisId": 1,
      "nota": 5,
      "comentario": "Destino muito completo para cultura, tecnologia e paisagem natural."
    }
  ],
  "favoritos": [
    {
      "id": 1,
      "paisId": 1
    }
  ],
  "usuarios": [
    {
      "id": 1,
      "nome": "Pedro Henrique",
      "email": "pedro@example.com"
    }
  ]
}
```
## IMAGEM DA HOME

![Imagem da Home com os cards dos países](public/assets/img/print-home.jpg)

## IMAGEM DA TELA DE DETALHES

![Imagem da página de detalhes de um país](public/assets/img/print-detalhes.jpg)


## **Orientações Gerais**

Nesse projeto você vai encontrar a seguinte estrutura base:

* **Pasta db**
  Essa pasta contém um único arquivo: `db.json`. Esse arquivo serve de banco de dados simulado e nele você deve colocar as estruturas de dados que o seu projeto manipula.
  * **OBS**: Já incluímos a estrutura de usuários como exemplo e para que você possa utilizar no seu projeto. Se precisar, faça os ajustes necessários para seu projeto.
* **Pasta public**
  Nessa pasta você deve colocar todos os arquivos do seu site (front end). Aqui vão os arquivos HTML, CSS, JavaScript, imagens, vídeos e tudo o mais que precisar para a interface do usuário.
* **Arquivo README.md**
  Nesse arquivo é onde são colocadas as informações de quem está desenvolvendo o projeto e os registros solicitados no enunciado da tarefa.
* **Arquivo .gitignore**
  Configuração do que deve ser ignorado pelo git evitando que seja enviado para o servidor no GitHub.
* **Arquivo package.json**
  Considerado o manifesto do projeto ou arquivo de configuração. Nele são incluídas as informações básicas sobre o projeto (descrição, versão, palavras-chave, licença, copyright), a lista de pacotes dos quais o projeto depende tanto para desenvolvimento quanto execução, uma lista de  scripts do projeto, entre outras opções.
  * **OBS**: Esse arquivo é criado assim que o projeto é iniciado por meio do comando `npm init`.
  * **OBS2**: Esse arquivo já traz a informação de necessidade do JSONServer.
* **Pasta node_modules**
  Local onde ficam os pacotes dos quais o projeto depende. Evite enviar essa pasta para o repositório remoto. Essa pasta é reconstruída toda vez que se executa o comando `npm install`.

**Ambiente de desenvolvimento (IMPORTANTE)**

> A partir de agora, **NÃO utilizamos mais o LiveServer/FiveServer** durante o processo de desenvolvimento. O próprio JSONServer faz o papel de servidor.

Para iniciar o JSONServer e acessar os arquivos do seu site, siga os seguintes passos:

1. Abra a pasta do projeto dentro da sua IDE (por exemplo, Visual Studio Code)
2. Abra uma janela de terminal e certifique-se que a pasta do terminal é a pasta do projeto
3. Execute o comando `npm install`
   Isso vai reconstruir a pasta node_modules e instalar todos os pacotes necessários para o nosso ambiente de desenvolvimento (Ex: JSONServer).
4. Execute o comando `npm start`
   Isso vai executar o JSONServer e permitir que você consiga acessar o seu site no navegador.
5. Para testar o projeto:
   1. **Site Front End**: abra um navegador e acesse o seu site pela seguinte URL: 
      [http://localhost:3000]()
   2. **Site Back End**: abra o navegador e acesse as informações da estrutura de usuários por meio da API REST do JSONServer a partir da seguinte URL: 
      [http://localhost:3000/usuarios](http://localhost:3000/usuarios)

Ao criar suas estruturas de dados no arquivo db.json, você poderá obter estes dados através do endereço: http://localhost:3000/SUA_ESTRUTURA, tal qual como foi feito com a estrutura de usuários. **IMPORTANTE**: Ao editar o arquivo db.json, é necessário parar e reiniciar o JSONServer.

**IMPORTANTE:** Assim como informado anteriormente, capriche nesta etapa, pois você vai precisar dessa parte para as próximas semanas. 

**IMPORTANTE:** Você deve trabalhar:

* na pasta **`public`,** para os arquivos de front end, mantendo os arquivos **`index.html`**, **`detalhes.html`**, **`styles.css`** e **`app.js`** com estes nomes, e
* na pasta **`db`**, com o arquivo `db.json`.

Deixe todos os demais arquivos e pastas desse repositório inalterados. **PRESTE MUITA ATENÇÃO NISSO.**
