const menu = [
    {coffee: "Espresso", price: 5},
    {coffee: "Long Black", price: 5},
    {coffee: "Coffee with Milk", price: 6},
    {coffee: "Cappuccino", price: 7},
    {coffee: "Hot Chocolate", price: 4},
    {coffee: "Chocolate Milk", price: 5},
    {coffee: "Mocha", price: 8},
    {coffee: "White Coffee", price: 6},
];

let i

// ========== create dynamic code for each coffee ==========
let code = 1
for (i = 0 ; i < menu.length ; i++){
    menu[i]["code"] = code
    code++
}

// ========== Create choices ==========
choiceContainer = document.querySelector(".control_choice_container")
for (i = 0 ; i < menu.length ; i++){
    choiceContainer.innerHTML += `<button onclick="coffeeFunc(this)"><span>${menu[i].code}</span>) ${menu[i].coffee}  <span class="price-span">${menu[i].price}dh</span></button>`
}


// ========== Controle price ==========
let priceInput = document.querySelector(".display_choice_price input")

// calculate max price length
let priceLen = 0
for (i = 0 ; i < menu.length ; i++){
    if (String(menu[i].price).length > priceLen) {
        priceLen = String(menu[i].price).length
    }
}

let beepSound = document.querySelector(".beep-sound")
function priceNum(num){
    beepSound.play()
    beepSound.currentTime = 0
    if (priceInput.value.length < priceLen + 1) {
        priceInput.value += num.innerHTML
    } 
}
function reset(){
    priceInput.value = ""
}


// ========== Coffee choice ==========
let orderExist = false
let userChoice = {}
let r = document.querySelector(".r")

function coffeeFunc(coffee){
    orderExist = true

    // Hundle color onclick on coffee choice
    let buttons = document.querySelectorAll(".control_choice_container button")
    buttons.forEach(btn => {
        btn.classList.remove("active")
    })
    coffee.classList.add("active")
    //

    for (i = 0 ; i < menu.length ; i++){
        if (coffee.querySelector("span").innerText == menu[i]["code"]) {
            userChoice = menu[i]
            break
        }
    }
    r.innerHTML = `${userChoice["price"]}dh`

    console.log(userChoice)
}




// ========== Confirm order ==========
function confirm(){
    dipositPrice = Number(priceInput.value)

    let cup = document.querySelector(".cup")
    let cashBack = dipositPrice - userChoice["price"]
    
    if (orderExist && userChoice["price"] <= dipositPrice) {
        r.innerHTML = `cash back : ${cashBack}dh`
        cup.classList.add("ready")
        setInterval(() => {
            r.innerHTML = "Enjoy !"
        }, 1000);
        reset()
    }
    else if (orderExist && userChoice["price"] > dipositPrice) {
        r.innerHTML = "Invalid price !"
        r.style.color = "red"
        r.style.textShadow = "0 0 5px red"
    }
    else {
        r.innerHTML = "No order"
        reset()
    }

    setTimeout(() => {
        window.location.reload()
    }, 2000);
}