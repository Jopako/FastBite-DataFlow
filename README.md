# FastBite 
Este projeto faz parte de um desafio técnico para modernizar a infraestrutura da startup FastBite. O objetivo principal é retirar a aplicação Node.js da exposição direta na internet, utilizando Docker para isolamento e Nginx como Proxy Reverso.

## Techs

### Node.js & Express: API de entrega.

### Docker & Docker Compose.

### Nginx: Proxy reverso.

# Solução
A aplicação foi dividida em dois serviços principais:

app: Container Node.js rodando internamente na porta 3000. Ele não é acessível diretamente pelo host, garantindo maior segurança.

nginx: Atua como a porta de entrada (Porta 80). Ele recebe as requisições e as encaminha para o serviço Node.js através da rede interna do Docker.

# Como rodar o projeto

Certifique-se de ter o Docker instalado.

Clone o repositório:

```Bash
git clone https://github.com/seu-usuario/fastbite.git
cd fastbite
Suba os containers:

Bash
docker-compose up -d
Acesse no navegador:
http://localhost
```
