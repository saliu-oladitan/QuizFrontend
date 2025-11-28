import React from 'react'

const NextButton = ({
  selectedOption, 
  setQuestionIndex, 
  setSelectedOption, 
  numQuestions,
  questionIndex,
  correctOption,
  setStudentScore,
  setLoadingState,
  submitQuizToApi
}) => {

    if(selectedOption === null) return null;

    function NextQuestion(){
        setQuestionIndex(curr => curr + 1) //Whenever we click on the Next button, increse the value of the QuestionIndex by 1 so that it shows the next question. Setter function setQuestionIndex.
        if(selectedOption === correctOption){
          setStudentScore(curr => curr + 5) // Increase the score by 5 points for each correct answer
        }
        setSelectedOption(null); // Reset the selected option for the next question
    }
 

    function SubmitQuiz(){
      setLoadingState('finished')
      if(selectedOption === correctOption){
        setStudentScore(curr => {
          const updatedScore = curr + 5; // Increase the score by 5 points for each correct answer
          submitQuizToApi(updatedScore); // Submit the quiz with the updated score
          return updatedScore;
        })
      }
    }

  if(questionIndex === numQuestions - 1){
    return (
      <button className='btn btn-ui' onClick={SubmitQuiz}>
        Submit Quiz
      </button>
    )
  }

  return (
    <button className='btn btn-ui' onClick={NextQuestion}>
      Next
    </button>
  );
};

export default NextButton
