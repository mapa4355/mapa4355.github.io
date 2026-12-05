// Complete variable definitions and random functions

const customName = document.getElementById("area-code-input");
const generateBtn = document.querySelector("");
const story = document.querySelector(".phone-number");

function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}
