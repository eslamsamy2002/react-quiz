import Lottie from 'lottie-react'

import ani from '../animations/Yellow Quiz.json'

export default function StartScreen({numQuestions, dispatch}) {
  return (
    <div className='start'>
      <h2 className='typing'> Welcome to The React Quiz!</h2>
      <div className="animation ">
          <Lottie  style={{height:450}} animationData={ani}/>
      </div>
      <h3> {numQuestions} questions to test your React mastery</h3>
      <button className='btn btn-ui' onClick={()=>dispatch({type:"start"})}> Let's Start</button>
    </div>
  )
}
