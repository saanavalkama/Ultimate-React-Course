/*JUST AN EXERCISE BUT COULD BE USED TO BUILD
SOMETHING MORE COMPLEX: NAVIGATION, ADD ITEMS
ETC. THE SKY IS THE LIMIT. NOT REALLY ON THIS
PROJECT BUT STILL */

import quizData from "./dummyData"
import Logo from "./components/Logo"
import QuizDisplay from "./components/QuizDisplay"

export default function App(){

  return(
    <div className="app-container">
      <Logo />
      <QuizDisplay data={quizData}/>
    </div>
  )
}

/*
APP: contains the static data
LIST:
FLASHCARD: most of the logic here. needs data
*/ 