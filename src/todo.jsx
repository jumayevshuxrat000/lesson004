import React, {useState} from "react";
import Card from "./card";


const Todo = ()=> {
    const [name, setName] = useState("");
    const [value, setValue] = useState([]);
    const submit = (e) => {
        e.preventDefault();
        const now = new Date();
        let data = [
          {
            name,
            time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            id: Date.now(),
          },
          ...value,
        ];

        setValue(data);
        setName("");
    }
    return(
        <div className="w-[60%] relative h-[500px] m-auto mt-10 my-50 p-5 border border-black rounded">
            <form onSubmit={submit}>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" className="mb-10 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="John" required />
                <button type="submit" className=" text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center absolute bottom-10">Submit</button>
            </form>
            <div className="mt-10">
                {value.map((item) => (
                    <Card key={item.id} {...item}/>
                ))}
            </div>
            <h1>Hello</h1>
        </div>
    )
}

export default Todo;