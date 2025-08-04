import { useEffect,useReducer } from 'react';
import Header from './Header';
import Main from './Main';
import Loader from './Loader';
import Error from './Error';
import StartScreen from './StartScreen';
import Quistion from './Quistion';
import questionss from './questionss';
import NextButton from './NextButton';
import Progress from './Progress';
import FinishScreen from './FinishScreen';
import Footer from './Footer';
import Timer from './Timer';
import Lottie from 'lottie-react';
import dev from '../animations/Quiz.json'
import timer from '../animations/Timer icons.json'

const SECS_PER_QUESTION = 30;

  const initialState = {
    questions: [],
    // 'loading','error','ready', 'active' ,'finished'
    status:"loading",
    index:0,
    answer:null,
    points:0,
    highscore: Number(localStorage.getItem("highscore")) || 0,
    secondRemaning:null,
  };

    function reducer(state,action){
    switch(action.type){
      case "dataRecieved":
        return{
          ...state,
          questions: action.payload,
          status:"ready",
        }
      case 'dataFailed':
        return{
          ...state,
          status:"error",
        }
          case 'start':
        return{
          ...state,
          status:"active",
          secondRemaning: state.questions.length * SECS_PER_QUESTION,
          
        }
        case "restart":
          return { ...initialState,
             questions: state.questions,
             status: "ready" };

       case 'finished':
        const newHighscore = state.points > state.highscore ?
         state.points: state.highscore;
        return {
          ...state,
          status: "finish",
          highscore: newHighscore,
        };
          case 'newAnswer':
            const question=state.questions.at(state.index);
            return{
              ...state,
              answer:action.payload,
              points:action.payload === question.correctOption? state.points + question.points: state.points,
            }
          
            case "nextQuestion":
              return{
                ...state,
                index:state.index + 1,
                answer:null,   
              }
              case"tick":
              return{
                ...state,
                secondRemaning:state.secondRemaning - 1,
                status:state.secondRemaning === 0 ?"finish"
                :state.status,
              }
        default:
          throw new Error("Action unknown");
    }
  }

const App = () => {


const [{questions,status,index,answer,points,highscore, secondRemaning}, dispatch] = useReducer(reducer, initialState);
 const numQuestions = questions.length;
 const maxScore = questions.reduce((prev,cur)=>prev+cur.points,0)
  useEffect(function () {
  try {
    dispatch({ type: 'dataRecieved', payload: questionss });
  } catch (err) {
    dispatch({ type: 'dataFailed' });
  }
}, []);
    useEffect(() => {
  if (status === "finish") {
    localStorage.setItem("highscore", highscore);
  }
  }, [status, highscore]);

  return ( 
    
    <div className='app'>
      <Header/>  
      <Main>
        {status !== "ready" && (
          <>
           <div className="animated-background">
            <Lottie animationData={dev} style={{ height: 1000 }}
             className="lottie-animation" />
          </div>
          <Lottie animationData={timer} style={{ height: 500 }}
             className="timerr" />
             <Lottie animationData={timer} style={{ height: 500 }}
             className="timerr-r" />
          </>
   
  )}
      {status === "loading" && <Loader/>}
      {status === "error" && <Error/>}
      {status === "ready" && <StartScreen numQuestions={numQuestions} dispatch={dispatch} />}
      {status === "active" && (<>
      <Progress maxScore={maxScore} numQuestions={numQuestions} answer={answer} index={index} points = {points}/>
      <Quistion question={questions[index]} dispatch={dispatch} answer={answer} />
      <Footer>
        <Timer dispatch={dispatch} secondRemaning={secondRemaning}/>
        <NextButton dispatch={dispatch} answer={answer} index={index} numQuestions={numQuestions}/>
      </Footer>
      
      </>
      )}
      {status === "finish" && <FinishScreen points={points} maxScore={maxScore} highscore={highscore} dispatch={dispatch}/>}
      </Main>
      
    </div>
  
    
  
   );
}
 
export default App;