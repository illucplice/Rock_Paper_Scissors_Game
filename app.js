let userScore =0;
let compScore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")

const userScorePara = document.querySelector("#userscore");
const compScorePara = document.querySelector("#compscore");

const genCompChoice = () => {
    const options = ["rock","paper","scissor"]; 
    const randIdx=Math.floor(Math.random()*3);
    console.log(randIdx);
    return options[randIdx];
};

const showWinner =(userWin,userChoice,compChoice) =>{
    if(userWin=== true){
        userScore++
        userScorePara.innerText=userScore;
        console.log("you win!");
        msg.innerText =  `You Win!${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++
        compScorePara.innerText=compScore;
        console.log("you lose");
        msg.innerText =`You Loose ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const drawGame =(userChoice,compChoice)=>{
        console.log("game was draw")
        msg.innerText= `Game Draw ${userChoice} draws ${compChoice}`;
        msg.style.backgroundColor = "grey" ;

}
const playGame = (userChoice)=>{
    console.log(`${userChoice} = user`);
    const compChoice = genCompChoice();
    console.log(`${compChoice} = computer`);

    if(userChoice ===compChoice){
        drawGame(userChoice,compChoice);
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            //scissor,paper
            userWin = compChoice === "paper" ? false:true;
        }
        else if(userChoice === "paper"){
            //rock,scissor
           userWin = compChoice ==="scissors"? false:true;
        }
        else{
            //rock,paper
            userWin = compChoice ==="rock"?false:true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

    

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});