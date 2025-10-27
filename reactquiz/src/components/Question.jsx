import { useQuiz } from "../context/QuizContext"

export default function Question(){

    const {questions, answer, index} = useQuiz()
    const question = questions[index]

   
    return(
    <div>
        <h4>{question.question}</h4>
        <Options />
        {answer !== null && <NextButton />}
    </div>
   ) 
}



function Options(){

  const {submitAnswer, answer,questions, index} = useQuiz()
  const question = questions[index]
  const {options, correctOption } = question

  const hasAnswered = answer !== null 

  return(
      <div className="options">
        {options.map((option,indx) => 
          <button 
            key={option} 
            className={
                `btn btn-option 
                ${indx === answer ? 'answer' : ""}
                ${!hasAnswered ? "" : indx === correctOption ? "correct" : "wrong"}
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

function NextButton(){

  const {questions, index, nextQuestion, finishQuiz,} = useQuiz()
  const numQuestions = questions.length
  

  
  if(index < numQuestions -1 ) return (
  <button 
    className="btn btn-ui"
    onClick={nextQuestion}
    >
    Next
    </button>)

  if(index === numQuestions - 1) return(
    <button
      className="btn btn-ui"
      onClick={finishQuiz}
    >
    Finish quiz
    </button>
  )
}