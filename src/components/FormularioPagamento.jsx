import React, { useState } from 'react';
import axios from 'axios';

const FormularioPagamento = () => {
  const [clientSecret, setClientSecret] = useState('');

  const handlePagamento = async () => {
    const response = await axios.post('http://localhost:5000/api/pagamento', {});
    setClientSecret(response.data.clientSecret);
  };

  return (
    <div>
      <button onClick={handlePagamento}>Criar Pagamento</button>
      {clientSecret && <div>Pagamento gerado com sucesso!</div>}
    </div>
  );
};

export default FormularioPagamento;
