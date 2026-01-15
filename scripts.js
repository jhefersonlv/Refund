const inputTitle = document.getElementById('title');
const inputCategory = document.getElementById('category');
const inputAmount = document.getElementById('amount');
const button = document.getElementById('add-expense');
const notification = document.getElementById('notification');
const li = document.getElementById('expense-list');
const totalAmount = document.getElementById('totalAmount');
let index = 0;
let amountSum = 0;


// Cria uma mascara para o valor em Reais
inputAmount.addEventListener('input', function(e) {
    let value = inputAmount.value.replace(/\D/g, '');

    value = Number(value) / 100;

    inputAmount.value = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
});

// Adiciona uma nova despesa ao clicar no botao
button.addEventListener('click', function(event) {
    if (inputAmount.value.trim() === '' || inputTitle.value.trim() === '' || inputCategory.value.trim() === '') {
        alert('Por favor, preencha todos os campos antes de adicionar uma despesa.');
        return;
    }

    event.preventDefault();
    const expense = inputTitle.value;
    const category = inputCategory.value;
    const amount = Number(inputAmount.value);
    
    li.innerHTML += `<li class="flex">
                        <div>
                            <div>
                                <img src="assets/${category}.svg" alt="icon ${category}">
                            </div>
                            <div>
                                <p>${expense.toLowerCase()}</p>
                                <span>${category}</span>
                            </div>
                        </div>
                            <div>
                                <p>${amount}</p>
                                <img src="assets/x.svg" alt="X">
                            </div>
                    </li>`;
    
    
                    
    notification.innerHTML = `${index + 1} despesas`;
    index++;

    // Atualiza o valor total das despesas
    amountSum = Number(amountSum) + amount;

    totalAmount.innerHTML = `<span>R$ </span>${amountSum}`;


    inputTitle.value = '';
    inputCategory.value = '';
    inputAmount.value = ''; 

});



