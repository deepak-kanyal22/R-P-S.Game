import React from "react";
import{ useState } from "react";

function App() {
   let [you,setyou]=useState(0);
   let [computer,setcomputer]=useState(0);
   let emojidata={
        "rock":" 🪨 ",
        "paper":" 💸 ",
        "scissors":" ✂️ "
    }
    let [userMove, setUserMove] = useState("rock");
    let [compMove, setCompMove] = useState("rock");

    let handleUserChoice=(choice)=>{
        const choices=["rock","paper","scissors"];
        const computerChoice=choices[Math.floor(Math.random()*3)];
        setUserMove(choice);
        setCompMove(computerChoice);
        if (choice===computerChoice) {
        } else if (
            (choice==="rock" && computerChoice==="scissors") ||
            (choice==="paper" && computerChoice==="rock") ||
            (choice==="scissors" && computerChoice==="paper")
        ) {
            setyou(you+1);
        } else {
            setcomputer(computer+1);
        }
    }
  return (
    <div>
      <h1>Rock-Paper-Scissors</h1>
      <h2>Computer: You</h2>
      <h1>{emojidata[compMove]}:{emojidata[userMove]}</h1>
      <h1>{computer}:{you}</h1>

      <button onClick={() => handleUserChoice("rock")}> 🪨 </button>
      <button onClick={() => handleUserChoice("paper")}> 💸 </button>
      <button onClick={() => handleUserChoice("scissors")}> ✂️ </button>
      <button onClick={()=>{setyou(0),setcomputer(0),setUserMove(""),setCompMove("")}}> 🔄 </button>
    </div>
  );
}

export default App;