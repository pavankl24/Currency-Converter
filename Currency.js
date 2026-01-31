const BASE_URL = "https://currencyapi.shreezvevoo.workers.dev/convert";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select")
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg")

for (let select of dropdowns) {
    for (currencycode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currencycode;
        newOption.value = currencycode;
        if (select.name === "from" && currencycode === "USD") {
            newOption.selected = "selected"
        } else if (select.name === "to" && currencycode === "INR") {
            newOption.selected = "selected"
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateflag(evt.target);
    });
}
const updateflag = (element) => {
    let currencycode = element.value;
    let cc = countryList[currencycode];
    let newSrc = `https://flagsapi.com/${cc}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};
btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    console.log(amtVal);
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    const URL = `${BASE_URL}?from=${fromCurr.value}&to=${toCurr.value}&amount=${amtVal}`;
    let response = await fetch(URL);
    let data = await response.json();
    let finalAmount = data.converted;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

});