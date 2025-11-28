import { useEffect, useState } from "react";
import Header from "./components/Header";
import Loader from "./components/Loader";
import Error from "./components/Error";
import Main from "./components/Main";
import StartScreen from "./components/StartScreen";
import api from "../api";
import Question from "./components/Question";
import NextButton from "./components/NextButton";
import FinishedScreen from "./components/FinishedScreen";
import Progress from "./components/Progress";
import Footer from "./components/Footer";
import Timer from "./components/Timer";

const App = () => {
  const [loadingState, setLoadingState] = useState("loading");
  const [error, setError] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [username, setUsername] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctOption, setCorrectOption] = useState(null);
  const [studentScore, setStudentScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const scorePerQuestion = 5;
  const secondsPerQuestion = 10000;
  const numQuestions = questions.length;
  const quizTotalScore = numQuestions * scorePerQuestion;


  function getQuestion() {
  api
    .get("questions")
    .then((res) => {
      setQuestions(res.data);
      console.log(res.data);
    })

    .catch((err) => {
      console.log(err.message);
    });
  }

  function reloadPage(){
    setLoadingState("finished");
    getQuestion() 
    submitQuizToApi(studentScore)
  }

  function submitQuizToApi(updatedScore){
    const studentQuiz= {
      username: localStorage.getItem("username"), 
      score: updatedScore
    };
    api 
      .post("submit_quiz/", studentQuiz)
      .then((res) => console.log(res.data))
      .catch((err) => console.log(err.message || "Something went wrong"));
  }

  useEffect(function () {
    if(localStorage.getItem("username")){
     return reloadPage();
    }

    api
      .get("questions")
      .then((res) => {
        console.log(res.data);
        setQuestions(res.data);
        setLoadingState("ready");
      })
      .catch((err) => {
        console.log(err.message || "Something went wrong");
        setError(err.message || "Something went wrong");
      });
  }, []);



  // Warning not to reload the page or refresh the browser
  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault();
      event.returnValue = ""; // Required for some browsers to display the warning
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);









  return (
    <div className="app">
      <Header />
      {/* <h4>Score: {studentScore}</h4> */}
      <Main>
        {loadingState === "loading" && <Loader />}
        {error && <Error error={error} />}
        {loadingState === "ready" && (
          <StartScreen
            username={username}
            setUsername={setUsername}
            numQuestions={numQuestions}
            setLoadingState={setLoadingState}
            setTimeRemaining={setTimeRemaining}
            secondsPerQuestion={secondsPerQuestion}
          />
        )}
        {loadingState === "active" && (
          <>
            <Progress
              questionIndex={questionIndex}
              username={username}
              numQuestions={numQuestions}
            />
            <Question
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
              question={questions[questionIndex]} // Access the first question using questionIndex since questionIndex=0 by default
              setCorrectOption={setCorrectOption}
              correctOption={correctOption}
            />
            <Footer>
              <Timer 
                timeRemaining={timeRemaining} 
                setTimeRemaining={setTimeRemaining}
                setLoadingState={setLoadingState}
                submitQuizToApi={submitQuizToApi}
                studentScore={studentScore}
              />
              <NextButton 
              selectedOption={selectedOption} 
              setSelectedOption={setSelectedOption} 
              setQuestionIndex={setQuestionIndex}
              numQuestions={numQuestions}
              questionIndex={questionIndex}
              correctOption={correctOption}
              setStudentScore={setStudentScore}
              setLoadingState={setLoadingState}
              submitQuizToApi={submitQuizToApi}
            />
            </Footer>
          </>
        )}
        {loadingState === "finished" && (
          <FinishedScreen 
            quizTotalScore={quizTotalScore} 
            studentScore={studentScore}
            setLoadingState={setLoadingState}
            setQuestionIndex={setQuestionIndex}
            setSelectedOption={setSelectedOption}
            setStudentScore={setStudentScore}
            setCorrectOption={setCorrectOption}
            setUsername={setUsername}
            />
        )}
      </Main>
    </div>
  );
};

export default App;
