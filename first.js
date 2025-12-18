let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#restbut");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let playo = true; 

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,5,8],
    [6,7,8],
];

boxes.forEach((box) => {
  box.addEventListener("click",() => {
    console.log("box was click");
    if(playo) {
        box.innerText = "0";
        playo = false;
    } else {
       box.innerText = "X";
         playo = true;
    }
    box.disabled = true;

    checkwinner();
  });
});

const disabledboxes = () => {
  for(let box of boxes) {
    box.disabled = true;
  }
}

const enabledboxes = () => {
  for(let box of boxes) {
    box.disabled = false;
    box.innerText = ""

  }
}



const ShowWinner  = (winner) => {
  msg.innerText = `🎉 Congratulations, winner is ${winner}`;
  msgcontainer.classList.remove("hide");
};


const checkwinner = () => {
   for(let patterns of winpatterns) {
    let pos1val = boxes[patterns[0]].innerText;
    let pos2val = boxes[patterns[1]].innerText;
    let pos3val = boxes[patterns[2]].innerText;
    
    if(pos1val != "" && pos2val != "" && pos3val != "") {
        if(pos1val === pos2val && pos2val === pos3val ){
             console.log("winner", pos1val);
             disabledboxes();
             ShowWinner(pos1val);
     }
   }
 }
};

const resetgame = () => {
  turn0 = true
  enabledboxes();
  msgcontainer.classList.add("hide");
}

newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);