import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom'; 
import '../assets/ResetarSenha.css'; 

const ResetarSenha = () => {
  const { token } = useParams();  // Captura o token da URL
  const [novaSenha, setNovaSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();  // Hook de navegação

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Envia o token e a nova senha para o backend
      const resposta = await axios.post('http://localhost:5000/api/usuarios/resetar-senha', { token, novaSenha });

      setMensagem(resposta.data.mensagem);
    } catch (erro) {
      setMensagem('Erro ao redefinir a senha. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // Função para redirecionar para a tela de Login
  const irParaLogin = () => {
    navigate('/');  // Redireciona para a tela de login
  };

  return (
    <div className="container-recuperacao">
      <form className="form-recuperacao" onSubmit={handleSubmit}>
        <h2>Redefinir Senha</h2>

        {/* Campo de nova senha */}
        <label htmlFor="novaSenha">Nova Senha</label>
        <input 
          type="password" 
          id="novaSenha" 
          name="novaSenha" 
          value={novaSenha} 
          onChange={(e) => setNovaSenha(e.target.value)} 
          required 
          placeholder="Digite sua nova senha"
        />
        
        {/* Botão de envio com carregamento dinâmico */}
        <button type="submit" disabled={loading}>
          {loading ? 'Redefinindo...' : 'Redefinir Senha'}
        </button>
        
        {/* Exibindo a mensagem de erro ou sucesso */}
        {mensagem && (
          <p className={mensagem.includes('Erro') ? 'erro' : 'sucesso'}>{mensagem}</p>
        )}

        {/* Botão para voltar para a tela de login */}
        <button type="button" onClick={irParaLogin} className="voltar-login">
          Voltar para o Login
        </button>
      </form>
    </div>
  );
};

export default ResetarSenha;
