'use strict';

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

function checkGuess() {
  let guess = Number(document.querySelector('.guess').value);

  if (!guess) 
  {
    document.querySelector('.message').textContent = "Enter a value";
  } 
  else if (guess === secretNumber)
  {
    document.querySelector('.message').textContent = "Correct answer...✅";
    document.querySelector('body').style.backgroundColor = "green";
    document.querySelector('.number').textContent = secretNumber;
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } 
  else if (guess > secretNumber) 
  {
    document.querySelector('.message').textContent = "Too high..👆";
    score--;
    document.querySelector('.score').textContent = score;
  } 
  else if (guess < secretNumber) 
  {
    document.querySelector('.message').textContent = "Too Low..👇";
    score--;
    document.querySelector('.score').textContent = score;
  }
}

document.querySelector('.check').addEventListener('click', checkGuess);

document.querySelector('.guess').addEventListener('keydown', function (event) 
{
  if (event.key === 'Enter') {
    checkGuess();
  }
});

document.querySelector('.again').addEventListener('click',function()
{
   score=20;
   secretNumber=Math.trunc(Math.random() *20)+1;
   document.querySelector('.score').textContent=score;
   document.querySelector('.number').textContent="?";
   document.querySelector('.message').textContent="Start guessing..."
   document.querySelector('body').style.backgroundColor="#222";
   document.querySelector('.guess').value='';
});

