import { useState } from 'react';
import { Link } from 'react-router';
import './Inicio.scss';


export default function Inicio() {
    return (
        
        
        
        <div>

            <h1>Mateus Jesus Carmo Dos Santos</h1>
            <h2>Turma: Informática C</h2>

            <Link to={'/Multiplicar'} >
            <p>Teste de multiplicar</p>
            </Link>
            <Link to={'/Dividir'} >
            <p>Teste de Divisão</p>
            </Link>
        </div>
    )
}
