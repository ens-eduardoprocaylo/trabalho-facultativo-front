import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Importando o React Router
import Registro from './components/Registro';  // Componente de Registro
import Login from './components/Login';  // Componente de Login
import RecuperarSenha from './components/RecuperarSenha';  // Componente de Recuperação de Senha
import ResetarSenha from './components/ResetarSenha';  // Componente de Redefinir Senha
import ViagemTela from './components/ViagemTela';  // Componente de TelaViagem

const App = () => {
  const [estaLogado, setEstaLogado] = useState(false);  // Estado de login
  const [mostrarRegistro, setMostrarRegistro] = useState(false);  // Controle para exibir a tela de registro

  // Função para alternar entre as telas
  const alternarRegistro = () => {
    setMostrarRegistro(!mostrarRegistro);  // Alterna entre as telas de login e registro
  };

  const handleCadastroSucesso = () => {
    setMostrarRegistro(false);  // Exibe a tela de login após o registro
  };

  const handleLoginSucesso = () => {
    setEstaLogado(true);  // Atualiza o estado para exibir a tela de viagem
  };

  const irParaLogin = () => {
    setMostrarRegistro(false);  // Exibe a tela de login
  };

  // Usando o React Router para navegação entre as páginas
  return (
    <Router>
      <Routes>
        {/* Rota para a tela de Login */}
        <Route 
          path="/" 
          element={mostrarRegistro ? (
            <Registro 
              onCadastroSucesso={handleCadastroSucesso} 
              irParaLogin={irParaLogin} // Passando a função para o Registro
            />
          ) : (
            <Login 
              onLoginSucesso={handleLoginSucesso} 
              irParaRegistro={alternarRegistro} // Passando a função para alternar para Registro
            />
          )}
        />

        {/* Rota para a tela de Recuperação de Senha */}
        <Route 
          path="/recuperar-senha" 
          element={<RecuperarSenha />} 
        />

        {/* Rota para a tela de Redefinir Senha com token da URL */}
        <Route 
          path="/resetar-senha/:token"  // A URL inclui o token
          element={<ResetarSenha />}   // O componente ResetarSenha será responsável por redefinir a senha
        />

        {/* Rota para a tela de ViagemTela após login */}
        <Route path="/viagem" element={estaLogado ? <ViagemTela /> : <Login />} />
      </Routes>
    </Router>
  );
};

export default App;
