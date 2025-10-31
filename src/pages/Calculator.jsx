import React from 'react'
import { useState } from 'react' 
import Button from 'react-bootstrap/Button';
function Calculator() {
      const [input,setInput]=useState("")

       const handleClick=(value)=>{
        setInput(input + value)
       }

       const handleClear=()=>{
        setInput("")
       }

       const handleCalculate=()=>{
        try{
          setInput(eval(input))
        }
        catch{
          setInput("Error")

        }
       }
       const handleScientific = (func) => {
    try {
      const num = parseFloat(input);
      let result = "";

      switch (func) {
        
        case "sqrt":
          result = Math.sqrt(num);
          break;
        case "square":
          result = num * num;
          break;
        case "pi":
          result = Math.PI;
          break;
        case "exp":
          result = Math.exp(num);
          break;
        default:
          result = "";
      }
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };
        
  return (
    <div className='text-center'>
        <div>{input||"0"}</div>
        <div>
            <div className='d-flex gap-2 mb-2 justify-content-center'>
          <Button onClick={handleClear}>C</Button>
          <Button onClick={() => handleScientific("sqrt")}>sqrt</Button>
          <Button onClick={() => handleScientific("square")}>square</Button>

            </div>
          <div className='d-flex gap-2 mb-2 justify-content-center'>
          <Button onClick={() => handleScientific("pi")}>pi</Button>
          <Button onClick={() => handleScientific("exp")}>exp</Button>
          <Button onClick={()=>handleClick('%')}>%</Button>
          <Button onClick={()=>handleClick('/')}>/</Button>
          </div>
          <div className='d-flex gap-2 mb-2 justify-content-center'>
          <Button onClick={()=>handleClick('7')}>7</Button>
          <Button onClick={()=>handleClick('8')}>8</Button>
          <Button onClick={()=>handleClick('9')}>9</Button>
          <Button onClick={()=>handleClick('+')}>+</Button>
          </div>
          <div className='d-flex gap-2 mb-2 justify-content-center'>
          <Button onClick={()=>handleClick('4')}>4</Button>
          <Button onClick={()=>handleClick('5')}>5</Button>
          <Button onClick={()=>handleClick('6')}>6</Button>
          <Button onClick={()=>handleClick('-')}>-</Button>
          </div>
          <div className='d-flex gap-2 mb-2 justify-content-center'>
          <Button onClick={()=>handleClick('1')}>1</Button>
          <Button onClick={()=>handleClick('2')}>2</Button>
          <Button onClick={()=>handleClick('3')}>3</Button>
          <Button onClick={()=>handleClick('0')}>0</Button>
          </div>
          <div className='d-flex gap-2 mb-2 justify-content-center'>
          <Button onClick={()=>handleClick('*')}>x</Button>

          <Button onClick={handleCalculate}>=</Button>
          </div>
        </div>
      </div>
  )
}



export default Calculator