//cotacao de moedas do dia 
const USD = 5.15
const CAD = 3.72
const NZD = 3.06
const DKK = 0.80
const EUR = 5.88
const GBP = 6.08
const CLP = 0.0056


//obtendo elementos do formulario 
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById ("description")
const result = document.getElementById("result")

//manipulando o input amount para receber apenas numeros
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g
  amount.value = amount.value.replace(/\D/g, "");
});


//capturando o evento submit do formulario
form.onsubmit = (event) => {
  event.preventDefault()

  switch(currency.value){
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break //nao olha as outras opcoes de moeda
    case "CAD": 
      convertCurrency(amount.value, CAD, "C$")
      break 
    case "NZD": 
      convertCurrency(amount.value, NZD, "NZ$")
      break
    case "DKK":
      convertCurrency(amount.value, DKK, "kr")
      break
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
    case "CLP":
      convertCurrency(amount.value, CLP, "$")
      break
  }
}

//funcao para converter a moeda
function convertCurrency(amount, price, symbol){
  try {
    description.textContent =`${symbol} 1 = ${formatCurrencyBRL(price)}` //exibe a cotacao da moeda selecionada
    
    //calcula o total 
    let total = amount * price 
    
    // formata o valor total 
    total = formatCurrencyBRL(total) .replace("R$","")

    //exibe o resultado total 
    result.textContent=`${total} Reais`

    //aplica a classe que exibe o footer para mostrar o resultado
    footer.classList.add ("show-result") 
    
  } catch (error) {
    console.log(error)
    footer.classList.remove ("show-result") //remove a classe do footer removendo ele da tela
    alert ("Não foi possível fazer a conversão. Tente novamente mais tarde.")
  }
}
//formata a moeda em real brasileiro
function formatCurrencyBRL (value) {
  //converte para numero para utilizar o toLocalString para formatar no padrao BRL
  return Number(value).toLocaleString("pt-BR", { 
    style:"currency",
    currency:"BRL",
  })
}