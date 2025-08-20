import React, { useEffect } from "react";
import Block from "../../components/gameComponents/block";
import { useState } from "react";
import { generateBlockGameArray } from "../../utility/generateBlockGameArray";
function BlockGame() {
  const colors=["red","blue","green","yellow"];
  const colorMap = {
        red: "text-red-700",
        blue: "text-blue-500",
        green: "text-green-600",
        yellow: "text-yellow-300",
        orange: "text-orange-400",
        purple: "text-purple-600",
    };
  const [blockArray, setblockArray] = useState([]);
  const [show, setshow] = useState(true);
  const [score, setscore] = useState(0);
  const [mistake, setmistake] = useState(0);
  const [gameOver, setgameOver] = useState(false);
  const [targetColor, settargetColor] = useState("red");
  const [targetScore,settargetScore]=useState(4);
  const [restart, setrestart] = useState(1)
  
  const [Win, setWin] = useState(false)
  useEffect(() => {
    getBlocks();
  }, []);
  
  useEffect(() => {
    getBlocks();
  }, [restart]);
  
  const getBlocks = async () => {
    setblockArray([])
    setgameOver(false);
    setWin(false)
    setscore(0)
    setmistake(0)
    setshow(true)
    let target=await colors[Math.floor(Math.random()* colors.length)]
    settargetColor(target)
    let {blocks,colorScoreTracker} = await generateBlockGameArray();
    setblockArray(blocks);
    settargetScore(colorScoreTracker[target])
    setTimeout(() => {
      setshow(false);
    }, 5000);
  };

  useEffect(() => {
    if (mistake >= 5) {
      setgameOver(true);
    }
  }, [mistake]);

   useEffect(() => {
    if (score >= targetScore) {
      setWin(true);
    }
  }, [score]);

  return (
    <>
      {(gameOver || Win) && (
        <div
          className={`fixed z-[1000] w-screen h-screen bg-gray-500 bg-opacity-50 flex justify-center items-center`}
        >
          <div className="flex flex-col justify-center items-center">
          <h3 className="text-4xl md:text-8xl font-extrabold w-screen py-5 md:p-20 text-white text-center">
           {gameOver?"GAME OVER":"YOU WON!!"}
          </h3>
          <button onClick={()=>setrestart((restart)=>restart+1)} className="px-5 py-2 rounded font-semibold text-center bg-white text-black hover:text-white hover:bg-black w-40 block ">Restart Game</button>
          </div>
        </div>
      )}
      <div className="hidden md:flex bg-white max-w-screen py-5 flex justify-center gap-10 font-bold">
        <p>Mistakes: {mistake} / 5</p>
        <p>Score:{score}/ {targetScore}</p>
          <button onClick={()=>setrestart((restart)=>restart+1)} className="px-5 rounded font-semibold text-center bg-black text-white border-2 border-black hover:text-black hover:bg-white  w-40 block ">Restart Game</button>
        
      </div>
      <div
        className={`fixed ${
          show ? "block" : "hidden"
        } z-[1000] w-screen h-screen bg-gray-300 bg-opacity-50 flex justify-center align-middle items-center`}
      >
        <h3 className="text-4xl md:text-7xl font-extrabold w-screen py-5 md:p-20  bg-gray-800 bg-opacity-75 text-center">
          Select all <span className={colorMap[targetColor]}>{targetColor}</span> colored blocks
        </h3>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8 h-screen w-screen gap-1">
        {blockArray.length > 0 ?(
          blockArray.map((color, index) => {
            return (
              <Block
                color={color}
                key={index}
                show={show}
                checkBlock={targetColor}
                setscore={setscore}
                setmistake={setmistake}
              />
            );
          })):(<div>Loading</div>)}
      </div>
      <div className="block md:hidden bg-white max-w-screen py-5 flex justify-center gap-10 font-bold">
        <p>Mistakes: {mistake}</p>
        <p>Score:{score}</p>
          <button onClick={()=>setrestart((restart)=>restart+1)} className="px-5 rounded font-semibold text-center bg-black text-white border-2 border-black hover:text-black hover:bg-white  w-40 block ">Restart Game</button>
        
      </div>
    </>
  );
}

export default BlockGame;
