let boxes=document.querySelectorAll(".box");
let resetbutn=document.querySelector("#reset");
let newbutt=document.querySelector("#newb");
let msgcon=document.querySelector(".msg-con");
let msg=document.querySelector("#msg");
let turnO= true   ;   //player x,player O
const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box)=> {
    box.addEventListener("click",()=>{
        console.log("bloack was click");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        
        }
        box.disabled=true;

      checkwiner();

    })
});

const resetgame=()=>{
    turnO=true;
     enableebox();
     msgcon.classList.add("hide");
};

const enableebox=()=>{
for(let box of boxes){
box.disabled=false;
box.innerText="";}
}






const disablebox=()=>{
for(let box of boxes){
box.disabled=true;
}}
const showwinner=(winner)=>{
    msg.innerText=`Congratulation,winner is ${winner}`;
    msgcon.classList.remove("hide");
    disablebox();
}


  const checkwiner=()=>
    {
            for(let pattern of winpattern)
            {
               let pos1val=boxes[pattern[0]].innerText;
                let pos2val=boxes[pattern[1]].innerText;
                let pos3val=boxes[pattern[2]].innerText;
                 
                if(pos1val!=""&&pos2val!=""&&pos3val!="")
                {
                    if(pos1val===pos2val&&pos3val===pos2val)
                    {
                    console.log("winner");

                    showwinner(pos1val);
                    }
                }
            
            
            
            
            }


        }

        newbutt.addEventListener("click",resetgame);
        resetbutn.addEventListener("click",resetgame)