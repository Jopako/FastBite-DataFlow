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
---

# DataFlow
Este projeto faz parte de um desafio técnico para implementar alta disponibilidade na infraestrutura da fintech DataFlow. O objetivo principal é garantir que a API de pagamentos suporte múltiplas requisições simultâneas, utilizando Docker para orquestração e Nginx como Load Balancer (Round-Robin).

## Techs
### Flask (Python): API de processamento de pagamentos.
### Docker & Docker Compose.
### Nginx: Balanceamento de Carga.

# Solução

A aplicação foi estruturada para eliminar pontos únicos de falha e distribuir a carga de trabalho:

api1, api2, api3: Três instâncias idênticas da API Flask rodando em paralelo. Cada instância retorna seu próprio hostname, permitindo validar a distribuição das requisições.

nginx: Atua como balanceador de carga (Porta 80). Ele recebe as requisições e as distribui entre as três instâncias da API utilizando o algoritmo Round-Robin através da rede interna do Docker.

# Como rodar o projeto

```Bash
Clone o repositório:

git clone https://github.com/seu-usuario/dataflow.git
cd dataflow

Suba os containers:

docker-compose up -d
Acesse no terminal para validar o balanceamento:

curl http://localhost
(Execute o comando múltiplas vezes para ver o campo "host" alternar entre api1, api2 e api3).
```
