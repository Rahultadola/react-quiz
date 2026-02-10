import { useState, useRef } from 'react';

import QUESTIONS from "../questions.js";

import Progress from "./Progress.jsx";



function randomArr(ansArr) {
  const randomArr = [];

  while (randomArr.length < 4) {
    const anum = Math.floor(Math.random() * 4);
    if (randomArr.indexOf(ansArr[anum]) === -1) {
      randomArr.push(ansArr[anum]);
    }
  }
  return randomArr;
}



export default function Question({activeQuestion, onSubmitAnswer}) {
  const answers = useRef();
  const [isSelected, setIsSelected] = useState(false)
  const [isAnsChecked, setIsAnsChecked] = useState(false)

  const [ansSelected, setAnsSelected] = useState('');

  
  let totalTime = 10000;

  if(isSelected) {
    totalTime = 2000;
  }

  if(isSelected && isAnsChecked ) {
    totalTime = 1000;
  }
  

  function handleAnswerClick(ans) {    
    // selectedAns = ans;
    if (!isSelected) {
      setIsSelected(true)
      setAnsSelected(ans)
      

      setTimeout(() => {
        setIsAnsChecked(true)
        setTimeout(() => {
          console.log("Answer submitted!")
          onSubmitAnswer(ans)
          setIsSelected(false)
          setIsAnsChecked(false)
          setAnsSelected('')
        }, 1000)      
      }, 2000)
    }

  }

  function handleSkipClick() {
    onSubmitAnswer(null);
  }

  if(!isSelected && !isAnsChecked) {
    answers.current = randomArr(QUESTIONS[activeQuestion].answers)
  }


  return (
    <div id="question">
      <Progress key={`${totalTime}${QUESTIONS[activeQuestion].id}`} isSelected={isSelected} totalTime={totalTime} handleSkipAnswer={handleSkipClick} />
      <h2>{QUESTIONS[activeQuestion].text}</h2>
      <ul id="answers">
        {answers.current.map((ans) => {
          let cssClasses = "";
          if(isSelected) {
            cssClasses = ansSelected === ans ? 'selected' : ''
          }
          
          if( isAnsChecked && ansSelected === ans) {
            cssClasses = QUESTIONS[activeQuestion].answers[0] === ans ? 'correct' : 'wrong'
          }
  
          return (
            <li key={ans} className="answer">
              <button className={cssClasses} onClick={() => handleAnswerClick(ans)}>{ans}</button>
            </li>
          )
        })}
      </ul>
      
      <div id="skip-action"><button onClick={handleSkipClick}>Skip</button></div>
    </div>
  );
}