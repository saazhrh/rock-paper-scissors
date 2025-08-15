function getComputerChoice()
{
    let comp_choice=Math.floor(Math.random()*3);
    
    switch(comp_choice)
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

