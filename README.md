# FASE 2 - BACKEND E QUALIDADE

### DESAFIO QUALIDADE DE SOFTWARE 

### LoadTest API — Testes de Desempenho com Apache JMeter

## Sobre o projeto

Este projeto consiste no desenvolvimento de uma API REST utilizando Node.js e Express, com o objetivo de realizar testes de desempenho e carga utilizando o Apache JMeter.

A aplicação disponibiliza operações de consulta, cadastro, atualização e exclusão de usuários. Os testes foram realizados com diferentes quantidades de usuários virtuais para observar o comportamento da API sob diferentes níveis de carga.

## Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **Express:** framework utilizado para construção da API REST.
- **Apache JMeter:** ferramenta utilizada para testes de desempenho e carga.
- **Java 17:** ambiente necessário para execução do Apache JMeter.
- **Nodemon:** ferramenta para reinicialização automática do servidor durante o desenvolvimento.

## Estrutura do projeto

```text
loadtest-api/
├── src/
│   ├── controllers/
│   │   └── userController.js
│   ├── data/
│   │   └── users.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── server.js
├── reports/
├── .gitignore
├── package.json
└── README.md
```

## Funcionalidades da API

A aplicação disponibiliza os seguintes endpoints:

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/health` | Verifica o funcionamento da API |
| GET | `/users` | Lista todos os usuários |
| GET | `/users/:id` | Consulta um usuário pelo ID |
| POST | `/users` | Cadastra um novo usuário |
| PUT | `/users/:id` | Atualiza os dados de um usuário |
| DELETE | `/users/:id` | Remove um usuário |

**Observação:** os dados são armazenados em memória, sem utilização de banco de dados. Portanto, as alterações realizadas são perdidas quando o servidor é reiniciado.

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### 1. Clonar o repositório

```bash
git clone https://github.com/Pimentazx/loadtest-api.git
```

### 2. Acessar a pasta

```bash
cd loadtest-api
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Executar em modo de desenvolvimento

```bash
npm run dev
```

Ou executar normalmente:

```bash
npm start
```

Por padrão, a API estará disponível em:

```text
http://localhost:3000
```

Para verificar se está funcionando, acesse:

```text
http://localhost:3000/health
```

Resposta esperada:

```json
{
  "status": "OK",
  "message": "API funcionando corretamente!"
}
```

## Testes de desempenho com Apache JMeter

Foi utilizado o Apache JMeter para simular múltiplos usuários realizando requisições HTTP à API.

O principal objetivo foi avaliar a estabilidade da aplicação, o tempo de resposta, a taxa de erros e o throughput em diferentes cenários.

### Configuração dos cenários

Os testes utilizaram 10 repetições por usuário virtual.

| Cenário | Usuários virtuais | Requisições planejadas | Ramp-up |
|---|---:|---:|---:|
| Teste 1 | 10 | 100 | 5 segundos |
| Teste 2 | 100 | 1.000 | 20 segundos |
| Teste 3 | 200 | 2.000 | 40 segundos |
| Teste 4 | 500 | 5.000 | 100 segundos |
| Teste 5 | 1.000 | 10.000 | 200 segundos |

### Resultados obtidos

| Usuários | Requisições | Erros | Tempo máximo | Desvio padrão | Throughput |
|---:|---:|---:|---:|---:|---:|
| 10 | 100 | 0% | 6 ms | 0,863 ms | 22,15 req/s |
| 100 | 1.000 | 0% | 3 ms | 0,637 ms | 50,47 req/s |
| 200 | 2.000 | 0% | 3 ms | 0,634 ms | 50,25 req/s |
| 500 | 5.000 | 0% | 3 ms | 0,587 ms | 50,10 req/s |
| 1.000 | 10.000 | 0% | 3 ms | 0,579 ms | 50,05 req/s |

**Total:** 18.100 requisições realizadas, sem erros registrados.

### Análise dos resultados

Os testes demonstraram que a API respondeu com sucesso a todas as requisições realizadas nos cenários avaliados.

O throughput permaneceu próximo de 50 requisições por segundo a partir do cenário de 100 usuários virtuais. O tempo máximo registrado foi de 3 ms nos quatro últimos cenários.

Esses resultados demonstram estabilidade nas condições avaliadas. Entretanto, a estabilidade do throughput também indica a necessidade de considerar possíveis limitações do ambiente de execução e do próprio gerador de carga.

Os resultados não devem ser interpretados como garantia de capacidade para atender a mesma quantidade de usuários em ambiente de produção.

**Nota:** os tempos médios apresentados como 0 ms no Summary Report podem decorrer do arredondamento da exibição do JMeter. Não representam tempo de resposta literalmente igual a zero.

## Conclusão

O desenvolvimento da API e a realização dos testes permitiram aplicar conceitos de desenvolvimento backend, arquitetura REST, requisições HTTP e testes de desempenho.

A utilização do Apache JMeter possibilitou simular diferentes níveis de carga e analisar indicadores importantes, como throughput, tempo de resposta, desvio padrão e taxa de erros.

O projeto também demonstrou a importância de avaliar não apenas a quantidade de requisições concluídas, mas o comportamento da aplicação e as condições do ambiente durante os testes.

## Autor

**Guilherme Pimentel**

GitHub: [Pimentazx](https://github.com/Pimentazx)