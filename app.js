const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const amountInput = document.querySelector(".amount input");
const exchangeMsg = document.querySelector(".msg");

const populateCurrencyOptions = () => {
  dropdowns.forEach((select) => {
    Object.keys(countryList).forEach((currCode) => {
      const newOption = document.createElement("option");
      newOption.value = currCode;
      newOption.textContent = currCode;

      if (select.name === "from" && currCode === "USD") {
        newOption.selected = true;
      } else if (select.name === "to" && currCode === "PKR") {
        newOption.selected = true;
      }

      select.appendChild(newOption);
    });

    select.addEventListener("change", () => updateFlag(select));
  });
};

const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];

  if (!countryCode) return;

  const img = element.closest(".select-container")?.querySelector("img");

  if (img) {
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  }
};

const convertCurrency = async (event) => {
  event.preventDefault();

  const amount = Number(amountInput.value);

  if (!amount || amount <= 0) {
    exchangeMsg.textContent = "Please enter a valid amount.";
    return;
  }

  const fromCode = fromCurr.value.toLowerCase();
  const toCode = toCurr.value.toLowerCase();

  exchangeMsg.textContent = "Getting exchange rate...";

  try {
    const response = await fetch(`${BASE_URL}/${fromCode}.json`);
    if (!response.ok) throw new Error("Unable to fetch rates");

    const data = await response.json();
    const rate = data[fromCode]?.[toCode];

    if (!rate) throw new Error("Exchange rate not available");

    const convertedAmount = (amount * rate).toFixed(2);
    exchangeMsg.textContent = `${amount} ${fromCurr.value} = ${convertedAmount} ${toCurr.value}`;
  } catch (error) {
    exchangeMsg.textContent = "Something went wrong. Please try again.";
    console.error(error);
  }
};

populateCurrencyOptions();
updateFlag(fromCurr);
updateFlag(toCurr);

btn.addEventListener("click", convertCurrency);
[fromCurr, toCurr, amountInput].forEach((element) => {
  element.addEventListener("change", () => {
    if (amountInput.value) {
      convertCurrency({ preventDefault() {} });
    }
  });
});
