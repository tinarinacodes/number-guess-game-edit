const input = document.querySelector("input"),
  guess = document.querySelector(".guess"),
  checkButton = document.querySelector("button"),
  remainChances = document.querySelector(".chances");

input.focus();

let gameWon = false;
let endGame = false;
let randomNum = Math.floor(Math.random() * 10);
chance = 10;

checkButton.addEventListener("click", checkInput);

document.addEventListener('keydown', function(event){
  if(event.key === 'Enter'){
    if(endGame){
      replayGame()
    }
    else{
      checkInput();
    }
  }
});

function checkInput() {
  // Decrement the chance variable on every click
  chance--;
  let inputValue = input.value;
  
  remainChances.textContent = chance;

  // Check if the input value is equal to the random number
  if (inputValue == randomNum) {
     //call gameOver function 
     gameWon = true;
     endGame = true;
     gameOver();
     
    //Check if input value is > random number and within 1-99 range.
  } else if (inputValue > randomNum && inputValue < 101) {
    // Update the guess text and remaining chances
    guess.textContent = "Your guess is high";
    
    //Check if input value is < random number and within 1-99 range.
  } else if (inputValue < randomNum && inputValue > 0) {
    // Update the guessed number text and remaining chances
    guess.textContent = "Your guess is low";

  } else {
    // Update the guessed number text, color and remaining chances
    guess.textContent = "Your number is invalid";
    guess.style.color = "#DE0611";
  }
  if (chance < 0) {
     //call gameOver function
     endGame = true;
     gameOver()   
  }

}

function gameOver(){
  if(gameWon){
     // Update guessed number, disable input, check button text and color.  
     guess.textContent = "Congratulations!!";
     input.disabled = true;
     checkButton.textContent = "Replay" ;
     checkButton.removeEventListener("click", checkButton);
     checkButton.addEventListener("click", replayGame)
  }
  else{
     //Update check button, disable input, and clear input value.
    // Update guessed number text and color to indicate user loss.
     checkButton.textContent = "Replay";
     input.disabled = true;
     guess.textContent = "You lost the game"
     guess.style.color = "#DE0611";
     remainChances.textContent = "0";
     checkButton.removeEventListener("click", checkButton);
     checkButton.addEventListener("click", replayGame)
  }
}

function replayGame(){
  window.location.reload();
}
