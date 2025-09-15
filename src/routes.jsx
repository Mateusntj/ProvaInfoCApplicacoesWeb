import  {BrowserRouter, Routes, Route} from "react-router";

import Inicio from "./pages/Inicio";
import Dividir from "./pages/Dividir";
import Multiplicar from "./pages/multiplicar";

export default function Navegacao() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/Dividir" element={<Dividir />} />
                <Route path="/Multiplicar" element={<Multiplicar />} />
            </Routes>
        </BrowserRouter>
    )
}

