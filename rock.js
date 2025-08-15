

let humanScore = 0
let compScore = 0

function getComputerChoice()
{
     let random=Math.floor(Math.random()*3);
    
    switch(random)
    {
        case 0: return "rock";
        
        case 1: return "scissors";
        
        case 2: return "paper";
        
        default: return "invalid"
    }

}

function getHumanChoice()
{
     let human_choice=prompt("Enter rock-paper-scissors");
     return human_choice;
    
}



function playRound(comp_choice,human_choice)
{
    human_choice = human_choice.toLowerCase();

    if(comp_choice==human_choice)
        console.log("Its a tie!");

    else if(
        (human_choice=="rock"&&comp_choice=="scissors")||
        (human_choice=="scissors"&& comp_choice=="paper")||
        (human_choice=="paper"&& comp_choice=="rock")
    )
    {
    console.log("You win!");
    humanScore++;
    }

    else{
        console.log("You lose!");
        compScore++;
        }


}



function playgame()
{
    

    for(let i=0;i<5;i++)
    {
        const humanSelection=getHumanChoice();
        const compSelection = getComputerChoice();

        playRound(compSelection, humanSelection);

        console.log(`Scores-> Human : ${humanScore}, Computer : ${compScore}`)

       
    }
     if (humanScore > compScore) {
        console.log("🎉 You win the game!");
        } 
        else if (compScore > humanScore) {
        console.log("💻 Computer wins the game!");
        } 
        else {
        console.log("🤝 It's a tie game!");
}
}

playgame();