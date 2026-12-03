# Nexus IoT

Dashboard de monitoramento de dispositivos e sensores simulados.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## Sobre o projeto

Projeto pessoal de portfólio desenvolvido com HTML, CSS e JavaScript puro, sem necessidade de instalação de dependências ou compilação.

Explorar interfaces de telemetria e a integração conceitual entre desenvolvimento web e sistemas embarcados.

## Funcionalidades

- Temperatura e umidade simuladas a cada dois segundos
- Gráficos dinâmicos em Canvas
- Controle virtual de ventilação e iluminação
- Limite térmico configurável e registro de eventos
- Simulação de aquecimento, pausa e retomada
- Exportação do histórico em CSV
- Interface responsiva para computadores e dispositivos móveis.

## Demonstração

[Acessar o projeto](https://rahuan-rebello.github.io/Nexus/)

A demonstração online poderá ser acessada pelo GitHub Pages após a publicação.

## Tecnologias e conceitos

- HTML5 — estrutura da interface.
- CSS3 — estilização e responsividade.
- JavaScript — lógica e interações.
- Conceitos aplicados: Canvas API, temporizadores, simulação numérica, DOM e exportação de arquivos com Blob.

## Estrutura do projeto

```text
nexus/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── .editorconfig
├── .nojekyll
└── README.md
```

## Como executar localmente

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Execute o comando abaixo no terminal (requer Python instalado) ou utilize a extensão Live Server.

```bash
python -m http.server 8000
```

Acesse [http://localhost:8000](http://localhost:8000).

## Observações e limitações

Teste o botão de aquecimento e ajuste o limite térmico para observar os alertas. A ventilação altera o modelo simulado de temperatura. O histórico fica em memória durante a sessão. Não há sensores físicos, MQTT ou backend nesta versão. Uma evolução possível é integrar um ESP32 a uma API de telemetria.

## Autor

**Rahuan Rebello** — projeto pessoal de portfólio em Engenharia da Computação.
