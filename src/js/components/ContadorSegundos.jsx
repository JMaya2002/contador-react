import React, { useState, useEffect } from 'react';

function ContadorSegundos() {
  const [segundos, setSegundos] = useState(0);
  useEffect(() => {
    const contador = setInterval(() => {
      setSegundos(s => s + 1)
   }, 1000);
  return () => clearInterval(contador);
  }, []);

function resetContador()  {
  setSegundos(0);
}

  return(
    <div className='text-center'>
      <h1>La última cagada de Joel fue hace:</h1>
      <h2>{segundos} segundos.</h2>
      <button className='btn btn-danger' onClick={resetContador}>Reset</button>
    </div>

  );
}

export default ContadorSegundos;
