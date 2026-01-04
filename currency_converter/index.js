// Real-time Currency Converter
// Fetch real-time exchange rates from an API (e.g., https://api.exchangerate-api.com).
// Allow users to convert amounts between two selected currencies.
// Display the converted amount dynamically.
let btn = document.querySelector("#btn")
let country1= document.querySelector("#country1")
let country2= document.querySelector("#country2")
let amount = document.querySelector("#amount")
amount.focus()

btn.addEventListener("click",convertMoney)
fetchApi()
function fetchApi(){
    fetch(" https://v6.exchangerate-api.com/v6//latest/USD")
    .then((response)=>response.json())
    .then((value)=>{
        console.log(value.conversion_rates)
        for(let elem in value.conversion_rates){
            // console.log(elem)
        }
        getCountry(value.conversion_rates);
        
    })
}
function getCountry(countries){
    let out=''
    out += `<option value=''>Country</option>`
    
    for(let country in countries){
        out += `<option value='${country}'>${country}</option>`
    }
    country1.innerHTML=out;
    country2.innerHTML=out;
}
let p=document.querySelector('#p')
function convertMoney(){
    let val1=country1.value;
    let val2=country2.value;
    console.log(val1,val2)
    fetch("https://v6.exchangerate-api.com/v6//pair/"+val1+"/"+val2)
    .then((response)=>response.json())
    .then((value)=>{
        console.log(value)
        let ans = amount.value*value.conversion_rate;
        console.log(ans)
        p.textContent=ans

    })

}
