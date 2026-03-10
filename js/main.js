const PRODUCT1_NAME = "Blazer";
const PRODUCT1_PRICE = 95;
let PRODUCT1_QTY = 0;

const PRODUCT2_NAME = "Sweater";
const PRODUCT2_PRICE = 55;
let PRODUCT2_QTY = 0;

const VAT_RATE = 0.2;
const CURRENCY = "USD";
const USD_PER_EUR = 1.16;

console.log(typeof PRODUCT1_NAME);
console.log(typeof PRODUCT1_PRICE);
console.log(typeof PRODUCT1_QTY);

function normalizeCoupon(code) {
    let trimmed = code.trim();
    let upper = trimmed.toUpperCase();
    return upper;
}

const VALID_COUPONS = ["SAVE10", "SAVE15", "FREESHIP"];

function isValidCoupon(code) {
    return VALID_COUPONS.includes(code);
}

function validateAndNotify() {
    let inputCode = document.getElementById("promo-input").value;
    let normalized = normalizeCoupon(inputCode);

    if (isValidCoupon(normalized)) {

        if (normalized === "SAVE10") {
            alert("Vaš kupon donosi 10% popusta.");
        } else if (normalized === "SAVE15") {
            alert("Vaš kupon donosi 15% popusta.");
        } else if (normalized === "FREESHIP") {
            alert("Vaš kupon donosi besplatnu dostavu.");
        }

    } else {
        alert("Uneti kod nije validan.");
    }
}

function login() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "admin" && password === "admin") {
        return true;
    } else {
        return false;
    }
}

function testLogin() {
    if (login()) {
        alert("Login uspešan!");
    } else {
        alert("Pogrešni podaci!");
    }
}

let iznos = 0;

function dodajNaIznos(cena) {
    iznos += cena;
    console.log("Trenutni iznos:", iznos);
}

function openCart() {
    alert("Ukupan iznos porudžbine je: $" + iznos);
}

const allProducts = [
    { name: "Blazer", price: 95, qty: 12 },
    { name: "Sweater", price: 55, qty: 8 },
    { name: "Blouse", price: 32, qty: 5 },
    { name: "Jeans", price: 70, qty: 15 },
    { name: "Dress", price: 120, qty: 3 }
];

let totalValue = 0;

for (let product of allProducts) {
    totalValue += product.price * product.qty;
}

console.log("Ukupna vrednost lagera: " + totalValue + " USD");

let lowStock = [];

for (let product of allProducts) {
    if (product.qty < 10) {
        lowStock.push(product);
    }
}

console.log("Proizvodi sa malom količinom:", lowStock);

function findProductByName(list, searchName) {
    let normalizedSearch = searchName.toLowerCase().trim();

    for (let product of list) {
        let normalizedProductName = product.name.toLowerCase().trim();

        if (normalizedProductName === normalizedSearch) {
            return product;
        }
    }

    return null;
}

console.log(findProductByName(allProducts, "jeans"));
console.log(findProductByName(allProducts, "Dress"));
console.log(findProductByName(allProducts, "unknown"));



