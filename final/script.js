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
let phoneDigits = '';
let locked= false;


function DissolveCard(card) {
        card.classList.add('is-dissolve');
    }   
    function dissolveBack(card) {
        card.classList.remove('is-dissolve');
    }
    cards.forEach(card => {
        card.addEventListener('click', () => {
            if (locked) return; 
            DissolveCard(card);
            const value = card.getAttribute('data-value');
            if (firstCardValue === null) {
                firstCardValue = value;
                cardOneValue.textContent = value;
                keepButton.disabled = false;
                dissolveBackButton.disabled = false;
            } else if (secondCardValue === null) {
                secondCardValue = value;
                cardTwoValue.textContent = value;
                keepButton.disabled = true; 
                dissolveBackButton.disabled = true; 
                equation();
            }
            equation 
        });
    });


    
  
