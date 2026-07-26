//Make a local object to count the scores
let count=JSON.parse(localStorage.getItem('count')) ||
            {
                win:0,
                lose:0,
                tie:0
            };

//pick a random number
function Pickanumber(){
    //pick a random num from 0 to 1 
    let pikedvalue = Math.random();
    //make the 1 => 3 part (rock , paper , scissors)
    let theItem ;
    if(pikedvalue>0 && pikedvalue<1/3){
        theItem = 'Rock' ; 
    }else if (pikedvalue>1/3 && pikedvalue<2/3){
        theItem ='papper';

    }else if (pikedvalue>2/3 && pikedvalue<1){
        theItem ='scissors';
    }        
    return theItem;        
}

//You VS Computer
function Pickastause(type){
    // x is the name of the part that computer picked
    let x=Pickanumber();
    // x VS what you picked
    let stat;
    if (type==='Rock'){
        //Rock VS(rock,paper,scissors)
        if(x==='Rock'){
            stat='Tie.';
        }
        else if(x==='papper') {
            stat='lose.';            
        }
        else if(x==='scissors') {
            stat='Win.';            
        }
    }else if(type==='papper'){
        //Paper VS(rock,paper,scissors)
        if(x==='Rock'){
            stat='Win.';
        }
        else if(x==='papper') {
            stat='Tie.';            
        }
        else if(x==='scissors') {
            stat='lose.';            
        }     
    }else if (type==='scissors'){
        //Scissors VS(rock,paper,scissors)
        if(x==='Rock'){
            stat='lose.';
        }
        else if(x==='papper') {
            stat='Win.';            
        }
        else if(x==='scissors') {
            stat='Tie.';            
        }

        }
        
    // count your score
    function total(){
        let z = stat;
        if (z==="Win."){
            count.win++;
        }
        if (z==="Tie."){
            count.tie++;
        }
        if (z==="lose."){
            count.lose++;
        }
        //Make the object (count) local so it doent change when i refresh the web paga
        localStorage.setItem('count',JSON.stringify(count));

    }
    total();                    

    alert(`You Picked ${type}. Computer picked ${x}. You ${stat}
           Win : ${count.win} ,Lose : ${count.lose} ,Tie :${count.tie}`);
}

localStorage.setItem("count",JSON.stringify(count));


