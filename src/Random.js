import {useState} from "react";
import './Random.css';
function Random(){

    const [randomnum,generatenum] = useState();
    const [num,changenum] = useState(true);
    const generate=(event)=>{
        event.preventDefault();
        changenum(false);
        generatenum(Math.floor(Math.random()*101)+1);
    }

 return (
    <div className="container">
      <div className="card">
        {num && <p className="message">No number generated yet</p>}

        <h1 className="number">{randomnum}</h1>

        <button onClick={generate}>
          Generate Random Number
        </button>
      </div>
    </div>
  );
}
export default Random;