import QuizComplete from "../assets/quiz-complete.png";
import QUESTIONS from "../questions.js";

export default function Summary({userAnswers}) {
	let correct = 0;
	let wrong = 0;
	let skipped = 0;

	const ansList = []

	for (let i in userAnswers) {
		if (userAnswers[i] === null) {
			skipped += 1;
			ansList.push('skipped')

		} else {
			if (userAnswers[i] === QUESTIONS[i].answers[0]) {
				correct += 1;
				ansList.push("correct")
			} else {
				wrong += 1;
				ansList.push("wrong")
			}

		}
	}

	const wrongPercentage = Math.round(( wrong * 100 ) / QUESTIONS.length, 2);
	const correctPercentage = Math.round(( correct * 100 ) / QUESTIONS.length, 2);
	const skippedPercentage = Math.round(( skipped * 100 ) / QUESTIONS.length, 2);

	return (<div id="summary">
		<img  src={QuizComplete} alt="Quiz-Complete" />
		<h2>Quiz Completed!</h2>

		<div id="summary-stats">
			<p>
				<span className="number">{correct}%</span>
				<span className="text">correct</span>
			</p>
			<p>
				<span className="number">{wrong}%</span>
				<span className="text">wrong</span>
			</p>
			<p>
				<span className="number">{skipped}%</span>
				<span className="text">skipped</span>
			</p>
		</div>

		<ol>
			{userAnswers.map((ans, idx) => {
				const cssClasses = ansList[idx] === "skipped" ? "skipped" : ansList[idx] === "correct" ? "correct" : "wrong"

				return <li key={idx}>
					<h3>{idx + 1}</h3>
					<p className="question">{QUESTIONS[idx].text}</p>
					<p className={`user-answer ${cssClasses}`}>{ans}</p>
				</li>
			})}

		</ol>
	</div>)
}