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


function DissolveCard(card) {
        card.classList.add('is-dissolve');
    }   
    function dissolveBack(card) {
        card.classList.remove('is-dissolve');
    }
    cards.forEach(function(card){
        card.addEventListener('click', function () {
            if (secondCardValue !== null) return; 
            if (card===firstCardValue) return;

            DissolveCard(card);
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

    
  
