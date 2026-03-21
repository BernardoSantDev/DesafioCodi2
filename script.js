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

    if(parcela<=limite){
        box.className = "result-box aprovado"
        status.textContent = "✅ Empréstimo Aprovado!";
        detalhes.textContent = `A parcela compromete ${percentual}% do salário.`;
    } else {
        box.className = "result-box negado";
        status.textContent = "❌ Empréstimo Negado";
        detalhes.textContent = `A parcela de ${percentual}% excede o limite de 30%.`;
    }
}
