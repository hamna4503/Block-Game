export const generateBlockGameArray=()=>{
    let blocks=[];
    let colorScoreTracker={red:0,blue:0,green:0,yellow:0};
    const colors=["red","blue","green","yellow"];
    for(let i=0;i<32;i++){
        let colorIndex=Math.floor(Math.random()*colors.length)
        let newColor=colors[colorIndex]
        blocks.push(newColor)
        colorScoreTracker[newColor]+=1
    }
    // console.log(blocks)
    return {blocks,colorScoreTracker}

}