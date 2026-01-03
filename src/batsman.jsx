import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const handleSingle =()=>{
       const updatedRuns = runs + 1;
       setRuns(updatedRuns);
    }
    const handleSix =()=>{
       const updatedRuns = runs + 6;
       setRuns(updatedRuns);
    }
    return(
        <div>
            <h3>player:bangla Batsman</h3>
            {
                runs>50 && <p>your score 50</p>
            }
            <h1>score:{runs}</h1>
            <button onClick={handleSingle}>singles</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}