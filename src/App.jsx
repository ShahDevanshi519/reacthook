import React from "react";

import SecondApp from "./SecondApp";
function App(){

  const [counter,setCounter] = React.useState(0)
  const [msg,setMsg] = React.useState("")

  React.useEffect(() => {
    console.log("Componet Loaded")
    return () => console.log("Component Cloesed")
  },[])

  function increamentValue(){
    if(counter >= 5){
      setMsg("You can not increment value more than 5")
    }
    else{
      setCounter(counter + 1)
      setMsg('')
    }
  }

  const decrementValue = () =>{
    if(counter <= 0){
      setMsg("You can not Decrement value less than 0")
    }
    else{
      setCounter(counter - 1)
      setMsg('')
    }
  }

  return (<div>
    <h1>Hello World</h1>
    value is {counter}<br></br>
    <input type="button" onClick={increamentValue} value="+"/>
    <input type="button" onClick={decrementValue} value="-"/>
    {msg}
    <SecondApp/>
  </div>)
}

export default App