let boxes=document.querySelectorAll(".box");
let newGame=document.querySelector("#new");
let reset=document.querySelector("#reset");
let win=document.querySelector("#win");
let trueO=true;


let winPattern=[
      [0,1,2],
      [0,3,6],
      [0,4,8],
      [1,4,7],
      [2,4,6],
      [2,5,8],
      [3,4,5],
      [6,7,8]
    ];

newGame.addEventListener("click",()=>{
    New();
    win.style.display="none";
})

reset.addEventListener("click",()=>{
    New();
    win.style.display="none"; })


const New=()=>{
    for(box of boxes){
        box.innerText="";
        enable();
    }
}


boxes.forEach((box)=>{
box.addEventListener("click",()=>{
    console.log("button is clicked");
    if(trueO){
        box.innerText="O"
        trueO=false;
    }
    else{
        box.innerText="X";
        trueO=true;
    }
    box.disabled=true;
    winner();



})})

const disable=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}

const enable=()=>{
    for(box of boxes){
        box.disabled=false;
    }
}



const winner=()=>{
    for(let pattern of winPattern){
       let p1= boxes[pattern[0]].innerText;
       let p2= boxes[pattern[1]].innerText;
       let p3= boxes[pattern[2]].innerText;

        if(p1!=""&&p2!=""&&p3!=""){
            if(p1==p2&&p2==p3){
            win.innerText=`Congratulations! Winner is ${p1}`;
            win.style.display="block";
            disable();
            }
        }
    }
    
}

