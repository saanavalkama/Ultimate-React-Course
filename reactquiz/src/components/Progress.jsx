import { useQuiz } from "../context/QuizContext"

export default function Progress(){

 const {questions, index, answer, points } = useQuiz()
 const numQuestion = questions.length
 
  const pointsArray = questions.map(question => question.points)
  const maxPoints = pointsArray.reduce((a,b)=>a+b,0)

  return(
    <header className="progress">
      <progress max={numQuestion} value={index+Number(answer !== null)} />
     <p>Question <strong>{index+1}</strong> / {numQuestion} </p>
     <p><strong>{points}</strong>/{maxPoints} points</p>
    </header>)
}