import React, { useState } from 'react';
import Registro from './components/Registro';  // Componente de Registro
import Login from './components/Login';  // Componente de Login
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

  if (estaLogado) {
    // Substituindo o Mapa por ViagemTela
    return (
      <div className="viagem-container">
        <ViagemTela />  {/* Renderiza a tela de viagem após o login */}
      </div>
    );
  }

  return (
    <div>
      {mostrarRegistro ? (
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
    </div>
  );
};

export default App;
