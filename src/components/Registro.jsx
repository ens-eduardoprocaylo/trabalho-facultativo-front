import React, { useState } from 'react';
import '../assets/Registro.css';  // Estilos específicos para a tela de cadastro

function Registro({ onCadastroSucesso, irParaLogin }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erroCadastro, setErroCadastro] = useState('');  // Estado para erro de cadastro

  const handleCadastro = async (e) => {
    e.preventDefault();
    try {
      // Enviar os dados de cadastro para o backend
      const response = await fetch('http://localhost:5000/api/usuarios/registrar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nome, email, senha }),  // Enviando os dados do formulário
      });

      const data = await response.json();

      // Se o cadastro for bem-sucedido, chama onCadastroSucesso
      if (response.ok) {
        onCadastroSucesso();
      } else {
        // Caso haja erro, mostre a mensagem de erro
        setErroCadastro(data.mensagem || 'Erro ao registrar o usuário');
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      setErroCadastro('Erro de conexão com o servidor');
    }
  };

  return (
    <div className="registro-container">
      <form className="registro-form" onSubmit={handleCadastro}>
        <h2>Crie sua conta</h2>
        <label htmlFor="nome">Nome</label>
        <input 
          type="text" 
          id="nome" 
          name="nome" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
          required 
        />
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
        <button type="submit">Cadastrar</button>
        
        {/* Exibe a mensagem de erro, se houver */}
        {erroCadastro && <div className="erro-cadastro">{erroCadastro}</div>}

        <div className="link-to-login">
          <p>Já tem uma conta? <a href="#" onClick={irParaLogin}>Faça login aqui</a></p>
        </div>
      </form>
    </div>
  );
}

export default Registro;
