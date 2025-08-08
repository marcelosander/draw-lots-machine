# draw-lots-machine
Simple draw lots machine

# Máquina de sorteio
Máquina de sorteio simples

# Funcionamento
Define-se a faixa de valores esperados e a quantidade de resultados esperado ao sortear.

Os valores sorteados não são repetidos.

Os valores sorteados se mantêm salvos em arquivo, mantendo log em arquivo no servidor, mesmo sem uso de banco.

# Recursos utilizados

- node 18
- react
- express
- docker

# Subindo manualmente

Acessa cada a pasta de subprojeto (frontend e server) e executa `npm start`;
Com os serviços do ar  por padrão o frontend fica acessível na porta 3000 e o backend na porta 3001;

### Frontend

host: localhost:3000

### Backend

host: localhost:3001

Endpoints:
- GET /api/values para obter os valores já sorteados;
- DELETE /api/values para eliminar o histórico dos valores já sorteados;
- POST /api/run para solicitar uma extração de números de um sorteio;

# Subindo a partir de docker

executar start-app
`sh start-app.sh`

### Frontend

host: localhost:5000

### Backend

host: localhost:3001


# Telas

<img width="1716" height="1051" alt="image" src="https://github.com/user-attachments/assets/43a11fe7-c778-41d8-886b-e013a3aa2b9f" />

# Motivação

Esse projeto teve como cenário problemático que motivou a necessidade de realizar sorteios em um evento na qual os resultados eram apresentados em um telão e não era possível depender de internet e tivesse uma usabilidade simples para aplicar a gestão e o fato de atualizar a página não poderia perder resultados de histórico.

