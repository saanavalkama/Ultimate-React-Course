//hooks
import { useEffect, useReducer } from 'react'
//components
import StartScreen from './components/StartScreen'
import Question from './components/Question'
import Progress from './components/Progress'
import FinishedScreen from './components/FinishedScreen'
import Timer from './components/Timer'


export default function App(){

  function reducer(state,action){
    switch(action.type){
      case 'dataReceived':
        return {...state, questions:action.payload, status:'ready'}
      case 'dataFailed':
        return {...state, status:'error'}
      case 'start':
        return {...state, status:'active'}
      case 'newAnswer':{
        const question = state.questions.at(state.index)
        return {
          ...state, 
          answer: action.payload,
          points: action.payload === question.correctOption ? state.points + question.points : state.points
        }
      }
        case 'nextQuestion':
          return {...state, index: state.index + 1, answer: null}
        case 'finish':
          return {
            ...state,
            status:'finished',
            highscore: state.highscore < state.points ? state.points : state.highscore
          }
        case 'restart':
          return {...state, points: 0, answer: null, status: 'ready', index: 0, secondsRemaining:300}
        case 'tick':
          return { ...state, secondsRemaining : state.secondsRemaining - 1, status: state.secondsRemaining === 0 ? 'finished' : state.status}
      default:
        throw new Error('Unknown action')
    }
  }

  const initialState = {
    questions: [],
    //loading, error, ready, active, finished
    status:'loading',
    index : 0, 
    answer: null,
    points: 0,
    highscore: 0,
    secondsRemaining: 300
  }
  const [state, dispatch] = useReducer(reducer,initialState)
  const {questions, status, index, answer,points, highscore, secondsRemaining} = state

  const pointsArray = questions.map(question => question.points)
  const maxPoints = pointsArray.reduce((a,b)=>a+b,0)
  console.log(maxPoints)

  console.log(answer)
  console.log(state)

  useEffect(()=>{
    fetch("http://localhost:8000/questions")
      .then((res => res.json()))
      .then(data => dispatch({type:'dataReceived',payload:data}))
      .catch((err) => {
        console.log(err)
        dispatch({type:'dataFailed'})
      })
  },[])

  return(
    <div className='app'>
      <Header />
      <Main questions={questions} status={status}>
        {status === 'loading' && <Loader />}
        {status === 'error' && <Error />}
        {status === 'ready' && 
          <StartScreen 
            numQuestions={questions.length} 
            dispatch={dispatch}/>}
        {status === 'active' && 
        <>
          <Progress 
            index={index}
            points={points}
            numQuestion={questions.length}
            maxPoints={maxPoints}
            answer={answer}
          />
          <Question 
            question={questions[index]} 
            dispatch={dispatch} 
            answer={answer} 
            index={index}
            numQuestions={questions.length}
          />
          <Timer 
            dispatch={dispatch} 
            secondsRemaining={secondsRemaining}/>
          </>}
          {status === 'finished' && 
          <FinishedScreen
            points={points}
            maxPoints={maxPoints}
            highscore={highscore}
            dispatch={dispatch}
          />}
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


