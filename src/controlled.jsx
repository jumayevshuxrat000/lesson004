import { useRef } from "react";

const Controlled = () => {
  const inputRef = useRef(); 
  const phoneRef = useRef(); 

  const refInput = () => {
    inputRef.current.focus(); 
  };

  const change = (e) => {
    if (e.target.value.length > 16) {
      phoneRef.current.focus();
    }
  };

  return (
    <div>
      <input type="text" ref={inputRef} onChange={change} />
      <input type="text" ref={phoneRef} defaultValue={"+998"} />
      <button onClick={refInput}>Button</button>
    </div>
  );
};

export default Controlled;
