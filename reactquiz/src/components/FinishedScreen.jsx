export default function FinishedScreen({points, maxPoints, highscore, dispatch}){
  
  const percentage = (points / maxPoints) *100

  let emoji

  if(percentage === 100){ 
    emoji="🏅"
  }else if (percentage < 100 && percentage >=80){
    emoji="😃"
  } else if (percentage < 80 && percentage >= 60){
    emoji = "😅"
  } else if (percentage < 60 && percentage >= 40){
    emoji="🙃"
  } else {
    emoji="😒"
  }

  
  return(
    <div>
    <p className="result">
    <span>{emoji}</span>
      You scored <strong>{points}</strong> out of {maxPoints}
      (<strong>{Math.ceil(percentage)}</strong>%)
    </p>
    <p className="highscore">Highscore: {highscore}</p>
    <RestartButton
      dispatch={dispatch}
    />
    </div>

  )
}

function RestartButton({dispatch}){
    return(
        <button 
          className="btn btn-ui"
          onClick={()=>dispatch({type:'restart'})}  
        >
            Restart Quiz
        </button>
    )
}