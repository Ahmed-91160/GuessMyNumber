'use strict';

const btnVerifie = document.querySelector('.btn.check');
let score = 20;
const mysterNumber = Math.trunc(Math.random() * 20 + 1);
const message = document.querySelector('.message');

btnVerifie.addEventListener('click', () => {
  const guessNumber = Number(document.querySelector('.guess').value);

  if (!guessNumber) {
    message.textContent = '⛔ Entrez un nombre entre 0 et 20';
  } else if (guessNumber === mysterNumber) {
    message.textContent = 'Bravoooo 🏆';
  } else if (guessNumber < mysterNumber) {
    if (score > 1) {
      score--;
      document.querySelector('.score').textContent = score;
      message.textContent = "C'est plus !";
    } else {
      message.textContent = 'Game over 🚨';
      document.querySelector('.score').textContent = 0;
    }
  } else if (guessNumber > mysterNumber) {
    if (score > 1) {
      score--;
      document.querySelector('.score').textContent = score;
      message.textContent = "C'est moins !";
    } else {
      message.textContent = 'Game over 🚨';
      document.querySelector('.score').textContent = 0;
    }
  }
});
