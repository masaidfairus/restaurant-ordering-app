import { menuArray } from "./data.js";

let orderHTML = ''
const foodNames = menuArray.map(({ name }) => name)
const foodPrices = menuArray.map(({ price }) => price)
const foodList = document.getElementById('food-list')
const orderList = document.getElementById('order-list')
const totalOrderPriceEl = document.getElementById('total-order-price')
const orderMessage = document.getElementById('order-message')
const paymentModal = document.getElementById('payment-modal')
const discountSection = document.getElementById('discount-section')
const hasFoodDiscount = document.getElementById('food-discount')
const orderBtn = document.getElementById('order-btn')
const checkoutBtn = document.getElementById('checkout-btn')

const orderedList = () => {
    const cart = []
    let orderInstanceCounter = 0

    const addFoodToOrder = (foodIndex) => {
        const instanceId = orderInstanceCounter++
        const foodItem = {
            foodId: foodIndex,
            instanceId: instanceId
        }
        cart.push(foodItem)

        orderHTML += `
                        <div id="order-${instanceId}" class="order-item">
                            <div class="order-name">
                                <h3>${foodNames[foodIndex]}</h3>
                                <button data-remove="${instanceId}" class="remove-btn">remove</button>
                            </div>
                            <p>$${foodPrices[foodIndex]}</p>
                        </div>`
        calculateTotal()
    }

    const removeFoodFromOrder = (instanceIdToRemove) => {
        const indexToRemove = cart.findIndex(item =>
            item.instanceId == instanceIdToRemove
        )
        const element = document.getElementById(`order-${instanceIdToRemove}`)

        if (indexToRemove > -1) {
            cart.splice(indexToRemove, 1)

            if (element) {
                calculateTotal()
                element.remove()
            }
        }
    }

    const getOrderedFood = () => {
        return cart.map(foodIndex => foodNames[foodIndex])
    }

    const calculateTotal = () => {
        const totalPrice = cart.reduce((total, cart) => {
            return total + foodPrices[cart.foodId]
        }, 0)
        const discountAmmount = totalPrice * (20 / 100)
        if (hasFoodDiscount.checked) {
            return totalOrderPriceEl.textContent = `$${totalPrice} = $${totalPrice - discountAmmount}`
        } else {
            return totalOrderPriceEl.textContent = `$${totalPrice}`
        }
    }

    return {
        addFoodToOrder,
        removeFoodFromOrder,
        getOrderedFood,
        calculateTotal,
        cart
    }
}

const myOrder = orderedList()

orderBtn.addEventListener('click', openPaymentModal)
checkoutBtn.addEventListener('click', renderMessage)
document.addEventListener('click', (e) => {
    if (e.target.dataset.food) {
        myOrder.addFoodToOrder(menuArray.find(food => food.id == e.target.id).id)
        orderList.innerHTML = orderHTML
    } else if (e.target.dataset.remove) {
        myOrder.removeFoodFromOrder(e.target.dataset.remove)
    } else if (e.target.id == 'payment-modal') {
        paymentModal.classList.add('none')
    }
})

function renderMenu(menus) {
    const menuHTML = menus.map(menu => {
        return `<div class="food-menu">
                    <div class="food-wrapper">
                        <span class="food-heading">${menu.emoji}</span>
                        <div class="food-description">
                            <h2>${menu.name}</h2>
                            <p>${menu.ingredients.join(', ')}</p>
                            <p>$${menu.price}</p>
                        </div>
                    </div>
                    <button id="${menu.id}" type="button" data-food="${menu.name}" class="btn-add">+</button>
                </div>`
    }).join('')
    foodList.innerHTML = menuHTML
}

function openPaymentModal() {
    if (myOrder.cart.length > 0) {
        paymentModal.classList.remove('none')
        orderMessage.classList.add('none')
    } else {
        orderMessage.classList.remove('none')
        orderMessage.classList.add('error-message')
        orderMessage.innerHTML = `<h3>Minimum order of $1 required.</h3>`
    }
}

function renderMessage() {
    const checkoutInput = document.querySelector('.checkout-input')
    const checkoutSection = document.querySelector('.checkout-section')
    const addBtn = document.querySelectorAll('.btn-add')
    if (checkoutInput.value) {
        paymentModal.classList.add('none')
        checkoutSection.classList.add('none')
        discountSection.classList.add('none')
        orderMessage.classList.remove('none')
        orderMessage.classList.remove('error-message')
        orderMessage.innerHTML = `<h3>Thanks, James! Your order is on its way!</h3>`
    }
    addBtn.forEach(element => element.disabled = true)
}

renderMenu(menuArray)