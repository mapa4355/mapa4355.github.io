const cards = document.querySelectorAll('.card');
const keepButton = document.getElementById('keep-button');
const cardOneValue = document.getElementById('card-one-value');
const cardTwoValue = document.getElementById('card-two-value');
const dissolveBackButton = document.getElementById('dissolve-back-button');
const modal = document.getElementById('result-modal');
const sumBox = document.getElementById('sum-box');
const input = document.getElementById('area-code-input');
const digitSlots = document.querySelectorAll('.digit-slot');
const finalNumber = document.getElementById('final-number');
const thanksButton = document.getElementById('thanks-button');
const backToGameButton = document.getElementById('back-to-game-button');

let firstCardValue = null;
let secondCardValue = null;
let digitsFilled = 0;
let sum = 0;


function dissolveCard(card) {
        card.classList.add('is-dissolved');
    }   
    function dissolveBack(card) {
        card.classList.remove('is-dissolved');
    }
    cards.forEach(function(card){
        card.addEventListener('click', function () {
            if (secondCardValue !== null) return; 
            if (card === firstCardValue) return;

            dissolveCard(card);
            const value = card.getAttribute('data-value');
            if (firstCardValue === null) {
                firstCardValue = card;
                cardOneValue.textContent = value;
            } else {
                secondCardValue = card;
                cardTwoValue.textContent = value;
                showSum();
            }
        });
    });

    function showSum() {//showing sum from chosen cards
        const x = Number(firstCardValue.getAttribute('data-value'));//top box
        const y = Number(secondCardValue.getAttribute('data-value'));//bottom box
        sum = x + y;
        sumBox.textContent = sum;

        keepButton.disabled = false;
        dissolveBackButton.disabled = false;
    }
//dissolve cards back 
    function resetFlip() {//prompts for yes and no when input is entered
        dissolveBack(firstCardValue);
        dissolveBack(secondCardValue);
        firstCardValue = null;
        secondCardValue = null;
        cardOneValue.textContent = '';
        cardTwoValue.textContent = '';
        sumBox.textContent = '';
        keepButton.disabled = true;
        dissolveBackButton.disabled = true;
    }

    function showResult() {
        let digits = '';
        digitSlots.forEach(function (slot) {
            digits = digits + slot.textContent;
        });
       let areaCode = input.value;
       if(areaCode === '') {
        areaCode = `___`;
         }
         finalNumber.textContent =
         `(` + areaCode + `) ` + digits.slice(0, 3) + `-` + digits.slice(3);
         
         modal.classList.add(`is-open`);
    }
keepButton.addEventListener(`click`, function () { //when keep button is pressed check if digits are filled and show result
    if (digitsFilled === 7) {
resetFlip();
showResult();
return;
    }
    digitSlots[digitsFilled].textContent = sum;
    digitsFilled = digitsFilled + 1;
    resetFlip();
    if (digitsFilled === 7) {
        showResult();
    }
});

dissolveBackButton.addEventListener(`click`, function () {
    resetFlip();
});

function showResult() {
    let digits = '';
    digitSlots.forEach(function (slot) {
        digits = digits + slot.textContent;
    });

    let areaCode = input.value;
    if(areaCode === '') {
        areaCode = `___`;
    }
    finalNumber.textContent =
        `(` + areaCode + `) ` + digits.slice(0, 3) + `-` + digits.slice(3);

    modal.classList.add(`is-open`);
}

thanksButton.addEventListener(`click`, function () {
    modal.classList.remove(`is-open`);

input.value = '';
digitSlots.forEach(function (slot) {
    slot.textContent = '';
});
digitsFilled = 0;
});

backToGameButton.addEventListener(`click`, function () {
    modal.classList.remove(`is-open`);
});