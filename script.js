function analisar(){
    const salario = parseFloat(document.getElementById('salario').value);
    const parcela = parseFloat(document.getElementById('parcela').value);
    const box = document.getElementById('resultBox');
    const status = document.getElementById('statusText');
    const detalhes = document.getElementById('detalhesText');

    if(isNaN(salario)|| isNaN(parcela)){
        status.textContent = "Erro!";
        detalhes.textContent = "Preencha os valores corretamente.";
        return;
    }

    const limite = salario * 0.3;
    const percentual = ((parcela/salario)*100).toFixed(1)

}
