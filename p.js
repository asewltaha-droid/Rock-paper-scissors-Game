//Make a local object to count the scores
let count = JSON.parse(localStorage.getItem('count')) || {
    win: 0,
    lose: 0,
    tie: 0
};

//add a praragraf of scors not an alert
//algorithm : change to js => change the html to the scores
function totalscoreElement(){
document.querySelector('.score')
.innerHTML=`Wins : ${count.win} ,Losses : ${count.lose} ,Ties :${count.tie}`;} 
totalscoreElement()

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
        //Update the parahraf
        totalscoreElement();
    }
    total();                    

    //add a paragraf that appers when the game begin and its not local

    const resultElement = document.querySelector('.S');
    if (resultElement) {
        resultElement.innerHTML = `You ${stat}<br>`;
    }

    const moveElement = document.querySelector('.js-move');
    if (moveElement) {
        moveElement.innerHTML = `
            You
            <img src="/Rock-paper-scissors/image/${type}-emoji.png" class="moveicone" > - 
            <img src="/Rock-paper-scissors/image/${x}-emoji.png" class="moveicone" >
            computer`;
    }
    
}    

localStorage.setItem("count",JSON.stringify(count));
