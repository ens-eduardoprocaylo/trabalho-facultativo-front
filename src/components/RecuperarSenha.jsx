import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 
import '../assets/RecuperarSenha.css'; 

const RecuperarSenha = () => {
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();  // Hook de navegação

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);  // Inicia o carregamento

    try {
      // Envia o pedido para a API do backend
     const resposta = await axios.post('http://localhost:5000/api/usuarios/recuperar-senha', { email });

      // Exibe a mensagem de resposta (sucesso ou erro)
      setMensagem(resposta.data.mensagem);
    } catch (erro) {
      // Caso ocorra erro, exibe a mensagem de erro
      setMensagem('Erro ao enviar link de recuperação. Tente novamente.');
    } finally {
      setLoading(false);  // Desativa o carregamento
    }
  };

  // Função para voltar à tela de login
  const voltarParaLogin = () => {
    navigate('/');  // Redireciona para a rota de login (rota principal)
  };

  return (
    <div className="container-recuperacao">
      <form className="form-recuperacao" onSubmit={handleSubmit}>
        <h2>Recuperar Senha</h2>
        
        {/* Label para o campo de e-mail */}
        <label htmlFor="email">E-mail</label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          placeholder="Digite seu e-mail"
        />
        
        {/* Botão de envio com carregamento dinâmico */}
        <button type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar Link de Recuperação'}
        </button>
        
        {/* Exibindo a mensagem de erro ou sucesso */}
        {mensagem && (
          <p className={mensagem.includes('Erro') ? 'erro' : 'sucesso'}>
            {mensagem}
          </p>
        )}
        
        {/* Link para voltar ao login */}
        <a href="#" className="voltar-login" onClick={voltarParaLogin}>
          Voltar para o Login
        </a>
      </form>
    </div>
  );
};

export default RecuperarSenha;
