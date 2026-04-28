let player = {
    name: "Player" ,
    chips: 100  
}
let playerEl = document.getElementById("player-el")
playerEl.textContent = player.name + ": $" + player.chips
function card() {
let randomCard = Math.floor(Math.random() * 13) + 1
if (randomCard === 1) {
    return 11
}
if (randomCard >= 10) {
    return 10
}
 return randomCard
}
let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false 
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
function startGame() {
    isAlive = true
    hasBlackJack = false
let firstCard = card()
let secondCard = card()
cards = [firstCard, secondCard]
sum = firstCard + secondCard
    renderGame()
} 
function showWelcome() {
    player.name = document.getElementById("name-input").value 
    playerEl.textContent = player.name + ": $" + player.chips
}
function renderGame() {
if (sum < 21) {
    message = "Do you want to draw a new card?"
}else if (sum === 21) {
    message = "Wohoo! You've got Blackjack!"
    hasBlackJack = true
    addChips()
      playerEl.textContent = player.name + ": $" + player.chips
}else {
    message = "You're out of the game!"
    isAlive = false
    addChips()
      playerEl.textContent = player.name + ": $" + player.chips
}
messageEl.textContent = message
sumEl.textContent = "Sum: " + sum
cardsEl.textContent = "Cards: "
for (let i = 0; i < cards.length; i++) {
    cardsEl.textContent += cards[i] + " "
}
}
function  newCard() {
    if (isAlive === true && hasBlackJack === false) {
        let nCard = card()
    sum += nCard
    sumEl.textContent = "Sum: " + sum
    cards.push(nCard)
    
    renderGame()
    }
}
function addChips() {
    if (hasBlackJack) {
        player.chips += 100
    } else if (!isAlive) {
        player.chips -= 50
    }
}
function cashOut() {
    if (isAlive === true) {
        player.chips += 50
        playerEl.textContent = player.name + ": $" + player.chips
        isAlive = false
        message = "You cashed out with $" + player.chips
        messageEl.textContent = message
    }

}
