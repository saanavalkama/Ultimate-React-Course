import { useContext } from "react";
import { createContext } from "react";
import { useReducer, useEffect } from "react";

const QuizContext = createContext()

function QuizProvider({children}){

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

  const [state, dispatch] = useReducer(reducer,initialState)

  useEffect(()=>{
    fetch("http://localhost:8000/questions")
      .then((res => res.json()))
      .then(data => dispatch({type:'dataReceived',payload:data}))
      .catch((err) => {
        console.log(err)
        dispatch({type:'dataFailed'})
      })
  },[])

  function startQuiz(){
    dispatch({type:'start'})
  }

  function submitAnswer(index){
    dispatch({type:'newAnswer', payload:index})
  }

  function nextQuestion(){
    dispatch({type:'nextQuestion'})
  }

  function finishQuiz(){
    dispatch({type:'finish'})
  }

  function tick(){
    dispatch({type:'tick'})
  }

  function restartQuiz(){
    dispatch({type:'restart'})
  }

  const {questions, status, index, answer, points, highscore, secondsRemaining} = state

  return(
    <QuizContext.Provider value={{
        questions,
        status,
        index, 
        answer,
        points,
        highscore,
        secondsRemaining,
        startQuiz,
        submitAnswer,
        nextQuestion,
        finishQuiz,
        tick,
        restartQuiz

    }}>
      {children}
    </QuizContext.Provider>
  )
}

function useQuiz(){
    const context = useContext(QuizContext)
    if(context === undefined){
        throw new Error("QuizContext was used outside its scope")
    }
    return context
}

// eslint-disable-next-line react-refresh/only-export-components
export {QuizProvider, useQuiz}