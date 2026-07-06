function somar(numero1, numero2, callback) {

    const resultado = numero1 + numero2;
  
    callback(resultado);
  
  }
  
  somar(55, 33, (resultado) => {
    console.log('Resultado:', resultado);
  });
