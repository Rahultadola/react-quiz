import { useState } from "react";
import QUESTIONS from "../questions.js";

import Summary from "./Summary.jsx";
import Question from "./Question.jsx";



export default function Quiz() {
  const [start , setStart] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestion = userAnswers.length;

  const quizEnded = userAnswers.length === QUESTIONS.length;

  function onSubmitAnswer(ans) {
    setUserAnswers((preState) => [...preState, ans]);
  }


  return (<>
    { start ? 
          quizEnded ? <Summary userAnswers={userAnswers}/> : 
            <div id="quiz">
              <Question activeQuestion={activeQuestion} onSubmitAnswer={onSubmitAnswer} />
            </div> 
        : <button className="start-btn" onClick={() => setStart((pv) => !pv)}>Start Quiz</button>}
    </>
  );
}
