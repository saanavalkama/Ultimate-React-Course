//hooks
//components
import StartScreen from './components/StartScreen'
import Question from './components/Question'
import Progress from './components/Progress'
import FinishedScreen from './components/FinishedScreen'
import Timer from './components/Timer'
import { QuizProvider, useQuiz } from './context/QuizContext'


export default function App(){

  const {status, questions} = useQuiz()

  console.log(questions)
  


  

  return(
    <div className='app'>
      <Header />
      <Main>
        {status === 'loading' && <Loader />}
        {status === 'error' && <Error />}
        {status === 'ready' && <StartScreen />}
        {status === 'active' && 
          <>
            <Progress />
            <Question />
            <Timer />
          </>}
        {status === "finished" && <FinishedScreen />}
      </Main>
    </div>  
  )  
}

function Header(){
  return(
    <header>
      <h1>The React Quiz</h1>
    </header>
  )
}

function Main({children}){



  return(
    <main className='main'>
      {children}
    </main>
  )
}

function Loader() {
  return (
    <div className="loader-container">
      <div className="loader"></div>
      <p>Loading questions...</p>
    </div>
  )
}

function Error() {
  return (
    <p className="error">
      <span>💥</span> There was an error fecthing questions.
    </p>
  );
}



