import React from "react";

const OptionContainer = ({question, setSelectedOption, selectedOption, setCorrectOption}) => {
  
  const options = question.options; // Access the options array from the question prop


  function selectAnswer(index, option){
    setSelectedOption(index); // Set the selectedOption to the index of the clicked option

    if(option.is_correct === true){
      setCorrectOption(index); // Set the correctOption to the index of the option chosen if the option chosen is the correctoption
    }
  }


  return (
    <div className="options">
      {options.map((option, index) => (
        <button 
          key={option.id} 
          className={`btn btn-option ${selectedOption === index ? "answer correct" : ""}`} // Apply the "selected" class if this option is selected. Just a visual effect for the selected option (index.css - .answer & .correct)
          onClick={() => selectAnswer(index, option)}
        >
          {option.option}
        </button>
      ))}
    </div>
  );
};

export default OptionContainer;
