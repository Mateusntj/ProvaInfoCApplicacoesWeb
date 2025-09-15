
import { useState } from 'react';
import { Link } from 'react-router';
import './Multiplicar.scss';

export default function Multiplicar() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [resultado, setResultado] = useState(null);

  function calcularMultiplicacao() {
    const produto = Number(num1) * Number(num2);
    setResultado(produto);
  }

  return (
     
    <div className="container-multiplicar">
      <Link to={'/'} >
            <p>Inicio</p>
            </Link>
            <Link to={'/Dividir'} >
            <p>Teste de Divisão</p>
            </Link>
      <p>Digite os dois números para multiplicar:</p>
      <input type="number"value={num1}onChange={(e) => setNum1(e.target.value)}
      />

          
      <input type="number"value={num2} onChange={(e) => setNum2(e.target.value)}/>
      <button onClick={calcularMultiplicacao}>Executar</button>
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
}