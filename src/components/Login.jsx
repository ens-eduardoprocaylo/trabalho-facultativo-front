import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';  // Importando o useNavigate do React Router
import '../assets/Login.css';  // Estilos específicos para a tela de login

function Login({ onLoginSucesso, irParaRegistro }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();  // Hook para navegação programática

  // Função de login com requisição ao backend
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/usuarios/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha }),  // Enviando os dados do formulário
      });

      const data = await response.json();

      // Se o login for bem-sucedido, chama onLoginSucesso
      if (response.ok) {
        onLoginSucesso();
        navigate('/viagem');  // Redireciona para a tela de viagem após o login bem-sucedido
      } else {
        // Caso haja erro, mostre a mensagem de erro
        alert(data.error || 'Erro ao fazer login');
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      alert('Erro de conexão com o servidor');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>
        <label htmlFor="email">E-mail</label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <label htmlFor="senha">Senha</label>
        <input 
          type="password" 
          id="senha" 
          name="senha" 
          value={senha} 
          onChange={(e) => setSenha(e.target.value)} 
          required 
        />
        <button type="submit">Entrar</button>

        {/* Link de Recuperação de Senha */}
        <div className="link-to-recover">
          <p><Link to="/recuperar-senha">Esqueceu sua senha?</Link></p>
        </div>

        {/* Link para ir ao Registro */}
        <div className="link-to-register">
          <p>Não tem uma conta? <a href="#" onClick={irParaRegistro}>Crie uma aqui</a></p>
        </div>
      </form>
    </div>
  );
}

export default Login;
