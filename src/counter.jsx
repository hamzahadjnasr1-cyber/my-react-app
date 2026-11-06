
import { useState } from "react";
export const Counter =() => {
    const [count,setCount] = useState(0);
        function handleClick()
        {
            setCount(count+1);
        }
    return(
        <>
         <h1 id="aa">counter: {count}</h1>
        <button onClick={handleClick} id="b2">increment</button>
        </>
    );

}
