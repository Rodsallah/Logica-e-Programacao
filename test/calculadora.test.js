const { somarDoisNumeros } = require('../src/calculadora')
const { expert } = require('chai');

decribe('Testes da Função de Soma', function () {
   it('A Função deve ser capaz de somar dois numeros positivos', function () {
      // Coleta o resultado da função
      const resultadoDaSoma = somarDoisNumeros(5, 3);   
      // Compara  o resultado com o valor que voce espera
      expert(resultadoDaSom).to.equal(8)
   });

   it('A Função deve ser capaz de somar dois numeros negativos', function () {

    // Coleta o resultado da função
    const resultadoDaSoma = somarDoisNumeros(50, -15);   

    // Compara  o resultado com o valor que voce espera
    expert(resultadoDaSom).to.equal(35)
   }); 
});