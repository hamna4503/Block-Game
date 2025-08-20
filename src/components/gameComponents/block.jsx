import React, { useState } from "react";

function Block({ color, show, checkBlock,setscore,setmistake }) {
    const colorMap = {
        red: "bg-red-700",
        blue: "bg-blue-500",
        green: "bg-green-600",
        yellow: "bg-yellow-300",
        orange: "bg-orange-400",
        purple: "bg-purple-600",
    };
    const [clicked, setclicked] = useState(false)
    return (
        <div onClick={() => {
            setclicked(true)
            if(clicked){return}
            if (color == checkBlock ){
                setscore((score)=>score+1)
            }else{
                setmistake((mistake)=>mistake+1)
            }
        }}
            className={`block ${clicked || show ? colorMap[color] : "bg-gray-900"}`}
        ></div>
    );
}

export default Block;
