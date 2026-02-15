import  React,{useState} from 'react';
function Counter(){
    const [counter,Setcounter] = useState(0);
    const decreasse = () => {
        Setcounter(counter -1 )
    }
    const reset = () => {
        Setcounter(0)
    }
     const increase = () => {
        Setcounter(counter + 1)
    }
    return(
        <>
        <div className='form'>
        <div className='counter'>
        <div className='cn'>{counter}</div>
        <div className='buttons'>
            <button onClick={decreasse}>-</button>
            <button onClick={reset}>Reset</button>
            <button onClick={increase}>+</button>
        </div>
        </div>
        </div>
        </>
    );
}
export default Counter