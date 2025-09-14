import { useRef } from "react";

const Controlled = ()=> {
    const ref = useRef();
    return (
        <div>
            <div ref={ref}>Iroda</div>
            <button onClick={() =>console.log(ref.current)}>Button</button>
        </div>
    ) 
        

}

export default Controlled;