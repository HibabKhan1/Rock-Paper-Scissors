let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer1=document.querySelector(".msg-container1");
let msg1=document.querySelector("#msg1");

const resetGame = () =>{
    userScore=0;
    compScore=0;
    userScorePara.innerText=userScore;
    compScorePara.innerText=compScore;
    msg.innerText ="Play your move";
    msg.style.backgroundColor="#845EC2";
    msgContainer1.classList.add("hide");
};

function startGame() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("game").style.display = "block";
}

const finalWinner=(userScore,compScore)=>{
    if(userScore===5){
        msg1.innerText="🎉Congratulation! You win🎉";
        msgContainer1.classList.remove("hide");
        confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
    });
    }else if(compScore===5){
        msg1.innerText="😞You loss! Try again";
        msgContainer1.classList.remove("hide");
    }else if(compScore===5 && userScore===5){
        msg1.innerText="It's a Draw!Try again";
        msgContainer1.classList.remove("hide");
}};
const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randTdx=Math.floor(Math.random()*3);
    return options[randTdx];
};
const drawGame=()=>{
    msg.innerText ="It's a Draw";
    msg.style.backgroundColor="#845EC2";
};
const showWinner=(userWin,userChoice,compChoice)=>{
    if (userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.style.backgroundColor="Green";
        msg.innerText=`🎉You Win! Your ${userChoice} beats ${compChoice}`;
    }else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.style.backgroundColor="Red";
        msg.innerText=`😞You Lose, ${compChoice} beats Your ${userChoice} `;
    }
    finalWinner(userScore,compScore);
};
const playGame=(userChoice)=>{
    console.log("user choice =",userChoice);
    const compChoice=genCompChoice();
    if (userChoice===compChoice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice=="rock"){
            userWin=compChoice==="paper"?  false : true;
        }else if(userChoice=="paper"){
            userWin=compChoice==="scissors"?  false : true;
        }else{
            userWin=compChoice==="rock"? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }

};
choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id"); //ye line sab ki alg alg ids jo hmne assign ki thi leayegi
        playGame(userChoice);
    })
});
newGameBtn.addEventListener("click",resetGame);