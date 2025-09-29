import React from 'react';

const Partner = () => {
  return (
    <div className="flex flex-col items-center text-center p-4 rounded-lg bg-white bg-opacity-10">
      <h2 className="text-2xl font-bold mb-4">Para Tom</h2>
      <p>Esta sección te permitirá estar al tanto del ciclo de Daniela.</p>
      <p className="font-bold mt-4">Esta funcionalidad está en construcción.</p>
      <p className="mt-2">En el futuro, podrás ingresar un código para vincular tu cuenta con la de Daniela y recibir actualizaciones.</p>
      <div className="mt-4 flex gap-4">
        <input type="text" placeholder="Ingresa el código de vinculación" className="bg-gray-700 text-white rounded-full py-2 px-4 focus:outline-none" />
        <button className="bg-accent hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
          Vincular
        </button>
      </div>
    </div>
  );
};

export default Partner;
