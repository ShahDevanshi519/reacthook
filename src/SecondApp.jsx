import React, { useEffect } from "react";

function SecondApp(){
    const [counter,setCounter] = React.useState(0)
    const [timer,setTimer] = React.useState(false)
    
    useEffect(() => {
        let interval;
        if(timer){
        interval = setInterval(() => {
            setCounter((counter) => counter + 1)
        },1000)
        }
        return () => clearInterval(interval)
    },[timer])

    return(<div>
        The Value Is {counter}
        <br></br>
        <input type="button" onClick={() => setTimer(true)} value="Start"/>
        <input type="button" onClick={() => setTimer(false)} value="pause"/>
        <input type="button" onClick={() => {
            setTimer(false)
            setCounter(0)
            }} value="stop"/>
    </div>)
}

export default SecondApp