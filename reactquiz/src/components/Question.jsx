export default function Question({question,dispatch,answer,numQuestions,index}){
   console.log(question)
    return(
    <div>
        <h4>{question.question}</h4>
        <Options 
          options={question.options} 
          dispatch={dispatch}
          answer={answer}
          question={question}
          />
        {answer !== null && 
        <NextButton
          dispatch={dispatch}
          numQuestions={numQuestions}
          index={index}

        />}
    </div>
   ) 
}

function Options({options,dispatch, answer, question}){

  function submitAnswer(index){
    dispatch({type:'newAnswer', payload:index})
  }

  const hasAnswered = answer !== null 

  return(
      <div className="options">
        {options.map((option,indx) => 
          <button 
            key={option} 
            className={
                `btn btn-option 
                ${indx === answer ? 'answer' : ""}
                ${!hasAnswered ? "" : indx === question.correctOption ? "correct" : "wrong"}
                ` 
            }
            onClick={()=>submitAnswer(indx)}
            disabled={hasAnswered}
            >
            {option}</button>
        )}
      </div>
    )
}

function NextButton({dispatch,index, numQuestions}){
  

  
  if(index < numQuestions -1 ) return (
  <button 
    className="btn btn-ui"
    onClick={()=>dispatch({type:'nextQuestion'})}
    >
    Next
    </button>)

  if(index === numQuestions - 1) return(
    <button
      className="btn btn-ui"
      onClick={()=>dispatch({type:'finish'})}
    >
    Finish quiz
    </button>
  )
}