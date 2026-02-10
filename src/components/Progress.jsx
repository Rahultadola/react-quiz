import { useState, useEffect }  from 'react';



export default function Progress({isSelected, totalTime, handleSkipAnswer}) {
	const [passedTime, setPassedTime] = useState(totalTime)

	useEffect(() => {
		const interval = setInterval(() => {
			setPassedTime((prevTime) => prevTime - 100)
		}, 100)

		return () => {
			clearInterval(interval)
		}
	}, []);


	useEffect(() => {
		if (passedTime <= 0 && !isSelected ) {
			handleSkipAnswer();
			setPassedTime(totalTime)
		}
	}, [passedTime, isSelected])

	// console.log(totalTime, passedTime)

	const progressWidth = (passedTime * 100) / totalTime;
	const cssName = totalTime === 10000 ? '' : totalTime === 2000 ? 'answered' : 'show-ans'

	return (
      <div className={`progress ${cssName}`}>
      	<div className="progress-value" style={{width: progressWidth + '%'}}>
      		
      	</div>
      </div>
	)
	
	// return <progress id="question-time" className={isSelected ? 'answered' : null} max={totalTime} value={passedTime} />

}