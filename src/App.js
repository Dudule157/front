import { useState } from "react";
import Login from "./Login";
import Salao from "./Salao";
import Menu from "./Menu";
function App() {
// Estado que controla se o usuário está logado
const [logado, setLogado] = useState(false);
// Se NÃO estiver logado → mostra a tela de login
if (!logado) {
return <Login onLogin={() => setLogado(true)} />;
}
// Se estiver logado → mostra o sistema
return (
<>
{/* Menu superior com botão de logout */}
<Menu onLogout={() => setLogado(false)} />
{/* Conteúdo principal */}
<Salao />
</>
);
}
export default App;