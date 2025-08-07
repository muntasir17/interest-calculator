let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});

let resultMessage = document.querySelector(".emi-result");
let btn = document.querySelector(".btn");
let inp1 = document.querySelector(".inp1");
let inp2 = document.querySelector(".inp2");
let inp3 = document.querySelector(".inp3");
btn.addEventListener("click",()=>{
let amount = Number(inp1.value);
let intrestrate = Number(inp2.value);
let month = Number(inp3.value);
if(amount === "" && intrestrate === "" && month === ""){
    resultMessage.innerHTML = `Enter First`
}else{
let first = intrestrate / 12;
console.log(first);
let monthly = (first * amount) / 100;
console.log(monthly);
let monthlyTotal = amount / month;
console.log(monthlyTotal);
let monthlypay = monthlyTotal + monthly;
monthlypay = monthlypay.toFixed(0);
 resultMessage.innerHTML = `You have to pay ${monthlypay} Taka Every Month`
}
});







