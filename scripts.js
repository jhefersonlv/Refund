//seleciona os elementos do formulario
const form = document.getElementById('form')
const amount = document.getElementById('amount')
const expense = document.getElementById('expense')
const category = document.getElementById('category')


// Seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const  totalAmount = document.getElementById('totalAmount')

amount.oninput = () => {
    let value = amount.value.replace(/\D/g, "")

    value = Number(value) / 100

    amount.value = formatCurrencyBRL(value)
}

function formatCurrencyBRL(value){
    value = value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })

    return value
}

form.onsubmit = (event) => {
    event.preventDefault()

    const newExpense = {
        id: new Date().getTime(),
        expense_name: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date(),
    }
    
    expenseAdd(newExpense)
    
    console.log(newExpense)
    // Resetar o formulario
    form.reset()
}

function expenseAdd(newExpense){
    try {
        // Cria o li dentro da ul
        const expenseItem = document.createElement("li")
        expenseItem.classList.add("expense")

        // Cria a img com seus atributos
        const expenseIcon = document.createElement("img")
        expenseIcon.setAttribute("src", `assets/${newExpense.category_id}.svg`)
        expenseIcon.setAttribute("alt", newExpense.category_name)

        // Cria a div e class
        const expenseInfo = document.createElement("div")
        expenseInfo.classList.add("expense-info")

        // Cria o Strong e Span contendo os seus conteudos digitados que estão no array
        const expenseName = document.createElement("strong")
        expenseName.textContent = newExpense.expense_name

        const expenseCategory = document.createElement("span")
        expenseCategory.textContent = newExpense.category_name

        // Cria o span do valor da despesa
        const expenseAmount = document.createElement("span")
        expenseAmount.classList.add("expense-amount")
        expenseAmount.textContent = newExpense.amount.toUpperCase().replace('R$', "")

        const expenseSmall = document.createElement("small")
        expenseSmall.textContent = "R$"

        //Cria a img de deletar
        const expenseDelete = document.createElement("img")
        expenseDelete.classList.add("remove-icon")
        expenseDelete.setAttribute("src", "assets/remove.svg")
        expenseDelete.setAttribute("alt", "Remover")
        
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, expenseDelete)
        expenseList.append(expenseItem)
        expenseInfo.append(expenseName, expenseCategory)
        expenseAmount.prepend(expenseSmall)

        //atualiza os totais
        updateTotals()

        expenseList.addEventListener("click", (event) => {
          if(event.target.classList.contains("remove-icon")){
            const itemToRemove = event.target.closest(".expense")
            itemToRemove.remove()
        } 
        
        updateTotals()
        })
        
        

    }catch{

    }
}

function updateTotals(){
    try {
        const itens = expenseList.children
        const totalExpense = document.getElementById("totalExpense")
  
            totalExpense.textContent = `${itens.length} ${itens.length > 1 ? "despesas" : "despesa"}`

        let total = 0

        for(let i = 0; i < itens.length; i++){
            const itemAmount = itens[i].querySelector(".expense-amount")

            let value = itemAmount.textContent.replace(/[^\d]/g, "").replace(",", ".")

            value = parseFloat(value)

                if(isNaN(value)){
                    return alert("Valor inválido detectado.")
                }
                total += Number(value)

        }



        totalAmount.innerHTML = `<small>R$</small>${totalAmount.textContent = formatCurrencyBRL(total / 100).replace("R$", "")}`

        } catch(error){
        console.log(error)
        alert("Erro ao atualizar os totais.")
    }
    }

