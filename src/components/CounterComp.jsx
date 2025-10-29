import React, {useState} from "react";

const CounterComp=()=>{
    const [Count, setCount]=useState(30);
    // console.log("Hello",Count);
    // const [value,setValue] = useState("Monu");

    // ASSIGNMENT HAI YE 
    // IF THE VALUE IS EVEN THEN RETURN EVEN ELSE ODD 


    return(
        <div>
            <p>Count Component - {Count}</p>
            <h2>Number is {Count%2==0 ? "Even" : "odd"}</h2>
          
            <button onClick={()=> setCount(Count+ 1)}>Increment</button>
            <button onClick={()=> setCount(Count-1)}>decrement</button>
            
        </div>
    );
};

export default CounterComp;
