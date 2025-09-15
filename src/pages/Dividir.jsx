import { useState } from 'react';
import { Link } from 'react-router';
import './Dividir.scss';

export default function Dividir() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [resultado, setResultado] = useState(null);

  function calcularDivisao() {
    if (Number(num2) === 0) {
      setResultado('Erro: divisão por zero');
    } else {
      const quociente = Number(num1) / Number(num2);
      setResultado(quociente);
    }
  }

  return (
    <div className="container-dividir">
        <Link className='linkp' to={'/'} >
            <p>Inicio</p>
            </Link>
           <Link className='linkp' to={'/Multiplicar'} >
            <p>Teste de multiplicar</p>
            </Link>
      <p>Digite os dois números para dividir:</p>
      <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)}
            />


      <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} />
      <button onClick={calcularDivisao}>Executar</button>
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
}
