// selecting elements

const roll_dice = document.querySelector(".roll_btn");
const hold_btn  = document.querySelector(".hold_btn");
const player1_hold_score = document.querySelector(".player_1 .hold_score");
const player2_hold_score = document.querySelector(".player_2 .hold_score");
const Player1_CurrentScore = document.getElementById("player_1_current");
const Player2_CurrentScore = document.getElementById("player_2_current");
const dice_image = document.querySelector(".dice_area img");

const new_game = document.querySelector(".new_game");


let currentScore, scores, activePlayer, playing;

function initialize()
{

    // console.log("dice_image", dice_image);

    // initial states
    // hold_score.textContent = 0;
    player1_hold_score.textContent = 0;
    player2_hold_score.textContent = 0;
    Player1_CurrentScore.textContent = 0;
    Player2_CurrentScore.textContent = 0;
    currentScore = 0;
    dice_image.classList.add("hidden");

    // sorry for 3 lenght array, cuz I'm too lazy to reset the all the classes to player0_class and Player1_class
    // that's why my array has length of 3 and activeplayer starts at 1 🙏😅
    scores = [0,0,0];
    activePlayer = 1;
    playing = true

    document.querySelector(`.player${activePlayer}_title`).style.fontWeight = "bold";
    document.querySelector(`.player${activePlayer}_blur`).classList.add("active");

    document.querySelector(`.player_${activePlayer}`).classList.remove("active");
    document.querySelector(`.player${activePlayer}_title`).classList.remove("active");

    document.querySelector(`.player_2`).classList.remove("active");
    document.querySelector(`.player2_title`).classList.remove("active");
    document.querySelector(`.player2_title`).style.fontWeight = "normal";
    document.querySelector(`.player2_blur`).classList.remove("active");

}

initialize();


function switchPlayer()
{
    document.querySelector(`.player${activePlayer}_title`).style.fontWeight = "normal";
    document.querySelector(`.player${activePlayer}_blur`).classList.remove("active");
    // first rest the current active player score
    document.getElementById(`player_${activePlayer}_current`).textContent = 0;
    currentScore = 0;
    activePlayer = activePlayer === 1 ? 2 : 1;
    document.querySelector(`.player${activePlayer}_title`).style.fontWeight = "bold";
    document.querySelector(`.player${activePlayer}_blur`).classList.add("active");
        
}

// roll the dice and get Random Number
roll_dice.addEventListener("click", () =>{

    if(playing)
    {
        // 1. generating random dice roll
        const randomNum = Math.trunc(Math.random()*6) + 1;

        // 2. display the dice image
        dice_image.classList.remove("hidden");
        dice_image.src = `./images/dice-${randomNum}.png`;
        

        // check for roll 1: if true, switch to next player
        if(randomNum !== 1)
        {
            // add dice value to the current score
            currentScore += randomNum;
            document.getElementById(`player_${activePlayer}_current`).textContent = currentScore;
            
        }
        // switch to next player
        else{
            switchPlayer();
        }

    }
});

hold_btn.addEventListener("click",()=>{

    if(playing)
    {
        //1. add current player score to active player's score

        scores[activePlayer] += currentScore;

        document.querySelector(`.player_${activePlayer} .hold_score`).textContent = scores[activePlayer];

        // 2. check if player's score >= 100

        if(scores[activePlayer] >= 50)
        {
            // finish the game
            dice_image.classList.add("hidden");
            playing = false;
            
            document.querySelector(`.player${activePlayer}_blur`).classList.remove("active");

            document.querySelector(`.player_${activePlayer}`).classList.add("active");
            document.querySelector(`.player${activePlayer}_title`).classList.add("active");

        }
        else{
            // switch to next player
            switchPlayer();
        }

    }
    
});

// resetting the game


new_game.addEventListener("click", initialize);