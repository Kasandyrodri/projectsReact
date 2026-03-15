//la palabra use tiene que ir en los hooks
import { useState } from 'react'

export const useCounter = (initialValue:number=10) => {
    const [counter,setCounter] = useState(initialValue)
    
    const handleAdd=()=>{
        setCounter(counter+1);
    }
    const handleSubtract=()=>{
        setCounter(prevState=>prevState-1)//otra forma
    }
    const handleResert=()=>{
        setCounter(5)
    }


    return {
        //values Porperties
        counter,

        //Methods /ACtions
        handleAdd,
        handleSubtract,
        handleResert,

    }
}
