import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3001";

function App() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(500);
  const [quantidade, setQuantidade] = useState(1);
  const [sorteados, setSorteados] = useState([]);
  const [ultimaExtracao, setUltimaExtracao] = useState([]);

  useEffect(() => {
    async function carregaNumerosSorteados() {
      try {
        const response = await axios.get(apiUrl + "/api/values", {
          min: parseInt(min),
          max: parseInt(max),
          size: parseInt(quantidade),
        });
        setSorteados(response.data.values);
      } catch (error) {
        console.error("Erro ao carregar números: ", error);
      }
    };
    carregaNumerosSorteados();
  }, []);

  async function sortearNumeros() {
    try {
      const response = await axios.post(apiUrl + "/api/run", {
        min: parseInt(min),
        max: parseInt(max),
        size: parseInt(quantidade),
      });
      const sorteadosAgora = response.data.values;
      console.log(sorteadosAgora);
      setUltimaExtracao(sorteadosAgora);
      setSorteados([...sorteadosAgora, ...sorteados]);
    } catch (error) {
      console.error("Erro ao sortear números: ", error);
    }
  }

  async function limparHistorico() {
    try {
      await axios.delete("http://localhost:3001/api/values");
      setSorteados([]);
    } catch (error) {
      console.error("Erro ao limpar histórico: ", error);
    }
  }

  return (
    <div>
      <h1>Sorteio</h1>
      <div id="configuracao-sorteio">
        <div id="item">
          <label>Número mínimo: </label>
          <input type="number" value={min} onChange={(e) => setMin(e.target.value)} />
        </div>
        <div id="item">
          <label>Número máximo: </label>
          <input type="number" value={max} onChange={(e) => setMax(e.target.value)} />
        </div>
        <div id="item">
          <label>Quantidade de sorteios: </label>
          <input type="number" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} />
        </div>
      </div>

      <button id="sortear" onClick={sortearNumeros}>Sortear</button>

      <div id="ultimos" > 
        <div class="conteudo">
          <h2>Última Extração:</h2>
          <ul>
            {ultimaExtracao.map((num, index) => (
              <li key={index}>{num}</li>
            ))}
          </ul>
        </div>
      </div>
      <div id="resumo">
        <div id="total">
          <h2>Total já sorteados:</h2>
          <b>{sorteados.length}</b>
        </div>
        <div id="historico">
          <h2>Histórico:</h2>
          <button id="limpar-historico" onClick={limparHistorico}>Limpar Histórico</button>
          <ul class="conteudo">
            {sorteados.map((num, index) => (
              <li key={index}>{num}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
