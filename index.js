document.body.style.zoom = "0.8";

var player1Score = 0;
var player2Score = 0;

var randomNumber1;
var randomNumber2;

const player1ScoreSpan = document.getElementById("p1-point");
const player2ScoreSpan = document.getElementById("p2-point");



    


function howToPlay(){

 alert(
      "🎲 Welcome to Nice & Dice! 🎲\n\n" +
      "🔥 Get ready for a thrilling dice showdown! 🔥\n\n" +
      "Here’s how it works:\n" +
      "1️⃣ Click the Start button to roll the dice.\n" +
      "2️⃣ Player 1 and Player 2 will each get a dice roll.\n" +
      "3️⃣ The highest number wins the round!\n\n" +
      "💡 Tip: Play as many rounds as you want — best out of 3 makes it even more exciting!\n\n" +
      "Good luck and may the best roll win! 🎉"
    );

    
    
  }



function random1(min,max){
 
  randomNumber1 = Math.floor(Math.random() * (max-min + 1)) + min;
 const diceImg1 =document.querySelector(".img1");

 diceImg1.setAttribute("src",`./images/dice${randomNumber1}.png`);

 return randomNumber1;

}

function reset(){

    player1Score = 0;
    player2Score = 0;
    player1ScoreSpan.textContent = 0;
    player2ScoreSpan.textContent = 0;
    
}


function random2(min,max){
 
  randomNumber2 = Math.floor(Math.random() * (max-min + 1)) + min;
 const diceImg2 =document.querySelector(".img2");

 diceImg2.setAttribute("src",`./images/dice${randomNumber2}.png`);

 return randomNumber2;

}

const heading = document.getElementById("h1-heading");

function winnerScore(result1, result2){
    
    if(result1===result2){
        heading.textContent ="It's a Tie!";
        heading.style.color ="#FF003A";
        
    } else if (result1 > result2) {
        player1Score += 1;
        heading.textContent ="Player 1 Wins!";
        heading.style.color ="#6DCDDB";
        
        player1ScoreSpan.textContent = player1Score;
        player2ScoreSpan.textContent = player2Score;

    } else {
        player2Score += 1; 
        heading.textContent ="Player 2 Wins!";
        heading.style.color ="white";
        heading.style.color ="hsla(41, 48%, 75%, 1.00)";
        player1ScoreSpan.textContent = player1Score;
        player2ScoreSpan.textContent = player2Score;
    }
      
    if (player1Score >= 3){
        // Update span and heading first
        player1ScoreSpan.textContent = player1Score; // stays 3
        heading.textContent = "Congratulations, Player 1 Won!";
        heading.style.color = "#FF003A";
        

        
    
        
        
        

        
        

    } else if (player2Score >= 3){
        player2ScoreSpan.textContent = player2Score; // stays 3
        heading.textContent = "Congratulations, Player 2 Won!";
        heading.style.color = "#FF003A";
        

        
        
    }
}


  let firstRound = true;

  const startButton = document.querySelector(".btn-start");
  

startButton.addEventListener("click", function () {
  
   if (startButton.textContent === "Rematch") {
    reset();
    heading.textContent = "Let's Play Again!";
    heading.style.color = "#FF003A";
    startButton.textContent = "Start"; 
    return; 
  }
  
  startButton.disabled = true;

  if(firstRound){
    howToPlay();
    firstRound = false;
  } 

  

  const result1 = random1(1,6);
  
  setTimeout(() => {
        alert("Player 1 Dice Score: " + result1);

    const result2 = random2(1,6);

    setTimeout(() => {
        alert("Player 2 Dice Score is : " + result2 + ".");

        winnerScore(result1,result2);

      startButton.disabled = false;
      startButton.textContent = "Next Roll";
        

      if (player1Score >= 3 || player2Score >= 3){
        
        startButton.textContent = "Rematch";
        
    }
    
    },1100)
  },1100);
  
});

      
