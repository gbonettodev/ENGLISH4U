import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { API_BASE_URL } from './lib/api';

// Importando todas as páginas do seu sistema
import Login from './pages/Login.jsx'; 
import Home from './pages/Home.jsx';
import Cadastro from './pages/Cadastro.jsx'; 
import Questao from './pages/Questao.jsx';
import Sobre from './pages/Sobre.jsx'; // A página do grupo Men's Caves
import QuestaoForm from './pages/QuestaoForm.jsx';

function App() {
  const [usuario, setUsuario] = useState(() => {
    try { return JSON.parse(localStorage.getItem('usuario') || 'null'); }
    catch { return null; }
  });
  const isAdmin = usuario?.role === 'admin';

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (!token) return;

    let active = true;
    fetch(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.erro || 'Não foi possível validar a sessão.');
        if (active && localStorage.getItem('jwtToken') === token) {
          localStorage.setItem('usuario', JSON.stringify(data.usuario));
          setUsuario(data.usuario);
        }
      })
      .catch((error) => {
        if (active) console.error('Erro ao atualizar o perfil da sessão:', error);
      });

    return () => { active = false; };
  }, []);

  return (
    <Routes>
      {/* Raiz do site mostra o Login */}
      <Route path="/" element={<Login />} />
      
      {/* Rota para a Home */}
      <Route path="/home" element={<Home />} />
      
      {/* Rota para o Cadastro */}
      <Route path="/cadastro" element={<Cadastro />} />

      {/* Rota para a tela de uma Questão específica */}
      <Route path="/questao/nova" element={isAdmin ? <QuestaoForm /> : <Navigate to="/home" replace />} />
      <Route path="/questao/:id/editar" element={isAdmin ? <QuestaoForm /> : <Navigate to="/home" replace />} />
      <Route path="/questao/:id" element={<Questao />} />

      {/* Rota para a página Sobre do Men's Caves */}
      <Route path="/sobre" element={<Sobre />} />

      {/* Volta ao login quando o endereço não corresponde a uma tela do app. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
