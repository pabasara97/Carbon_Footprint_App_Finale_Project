import 'react-native-get-random-values'; // Import the polyfill
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { v4 as uuidv4 } from 'uuid'; // Import uuid

const Quiz = ({ quizId }) => {
  const questions = [
    {
      question: "What is the main source of carbon emissions?",
      options: ["Transportation", "Agriculture", "Industry", "All of the above"],
      answer: "All of the above",
    },
    {
      question: "Which activity helps reduce carbon footprint?",
      options: ["Driving", "Cycling", "Flying", "None of the above"],
      answer: "Cycling",
    },
    {
      question: "What is the average carbon footprint of a person in the United States per year?",
      options: ["10 tons", "16 tons", "20 tons", "25 tons"],
      answer: "16 tons",
    },
    {
      question: "Which of the following activities has the highest carbon footprint?",
      options: ["Taking a flight", "Driving a car", "Using public transportation", "Riding a bicycle"],
      answer: "Taking a flight",
    },
    {
      question: "How much CO2 does a single tree absorb in a year on average?",
      options: ["5 kg", "10 kg", "20 kg", "25 kg"],
      answer: "20 kg",
    },
    {
      question: "What is the main greenhouse gas responsible for global warming?",
      options: ["Methane", "Nitrous oxide", "Carbon dioxide", "Ozone"],
      answer: "Carbon dioxide",
    },
    {
      question: "Which of the following is a renewable energy source?",
      options: ["Coal", "Natural gas", "Solar power", "Nuclear power"],
      answer: "Solar power",
    },
    {
      question: "How can you reduce your carbon footprint when shopping for groceries?",
      options: ["Buy locally produced food", "Use plastic bags", "Drive to the store", "Buy imported food"],
      answer: "Buy locally produced food",
    },
    {
      question: "What is the impact of eating less meat on your carbon footprint?",
      options: ["Increases carbon footprint", "No impact", "Reduces carbon footprint", "Doubles carbon footprint"],
      answer: "Reduces carbon footprint",
    },
    {
      question: "How much CO2 is emitted by an average car per kilometer?",
      options: ["0.1 kg", "0.2 kg", "0.3 kg", "0.4 kg"],
      answer: "0.2 kg",
    },
    {
      question: "Which of the following household activities uses the most energy?",
      options: ["Washing clothes", "Heating and cooling", "Cooking", "Lighting"],
      answer: "Heating and cooling",
    },
    {
      question: "What is the best way to reduce your carbon footprint from transportation?",
      options: ["Drive alone", "Carpool", "Use a motorcycle", "Take a taxi"],
      answer: "Carpool",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [lifelines, setLifelines] = useState({
    fiftyFifty: true,
  });
  const [lifelinesUsed, setLifelinesUsed] = useState([]);
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    setStartTime(new Date());
  }, []);

  const calculateDuration = () => {
    const endTime = new Date();
    const duration = Math.floor((endTime - startTime) / 1000); // Duration in seconds
    return `${duration} seconds`;
  };

  const saveResultsToFirestore = async (score) => {
    try {
      const auth = getAuth();
      const userId = auth.currentUser ? auth.currentUser.uid : 'unknown';
      const duration = calculateDuration();
      const uniqueQuizId = uuidv4(); // Generate a unique quizId

      console.log('Saving results to Firestore:', { score, userId, uniqueQuizId, duration });

      const docRef = await addDoc(collection(db, 'quizResults'), {
        score: score,
        timestamp: new Date(),
        userId: userId,
        quizId: uniqueQuizId, // Use the generated unique quizId
        duration: duration,
        correctAnswers: score,
        incorrectAnswers: questions.length - score,
        feedback: feedback,
        lifelinesUsed: lifelinesUsed,
      });
      console.log('Document written with ID: ', docRef.id);
    } catch (e) {
      console.error('Error adding document: ', e);
    }
  };

  const handleAnswer = (option) => {
    if (questions[currentQuestion] && option === questions[currentQuestion].answer) {
      setScore(score + 1);
      setFeedback('Correct!');
    } else {
      setFeedback('Incorrect!');
    }

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setFeedback('');
      }, 1000); // Delay to show feedback
    } else {
      setTimeout(() => {
        const finalScore = score + (questions[currentQuestion] && option === questions[currentQuestion].answer ? 1 : 0);
        saveResultsToFirestore(finalScore); // Save results to Firestore
        Alert.alert(
          'Quiz Completed!',
          `Your score: ${finalScore}/${questions.length}`,
          [
            {
              text: 'OK',
              onPress: () => {
                setCurrentQuestion(0);
                setScore(0);
                setFeedback('');
                setLifelines({
                  fiftyFifty: true,
                });
                setLifelinesUsed([]); // Reset lifelines used
              },
            },
          ]
        );
      }, 1000); // Delay to show feedback
    }
  };

  const handleFiftyFifty = () => {
    if (lifelines.fiftyFifty) {
      setLifelines({ ...lifelines, fiftyFifty: false });
      setLifelinesUsed([...lifelinesUsed, 'fiftyFifty']); // Record lifeline usage
      const incorrectOptions = questions[currentQuestion]?.options.filter(
        (option) => option !== questions[currentQuestion].answer
      );
      const optionsToShow = [questions[currentQuestion].answer, incorrectOptions[Math.floor(Math.random() * incorrectOptions.length)]];
      Alert.alert('50:50', `Options: ${optionsToShow.join(', ')}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carbon Footprint Quiz</Text>
      {questions.length > 0 && currentQuestion < questions.length ? (
        <>
          <Text style={styles.question}>{questions[currentQuestion].question}</Text>
          {questions[currentQuestion].options.map((option, index) => (
            <TouchableOpacity key={index} style={styles.button} onPress={() => handleAnswer(option)}>
              <Text style={styles.buttonText}>{option}</Text>
            </TouchableOpacity>
          ))}
          {feedback && <Text style={styles.feedback}>{feedback}</Text>}
          <View style={styles.lifelines}>
            <TouchableOpacity style={styles.lifelineButton} onPress={handleFiftyFifty} disabled={!lifelines.fiftyFifty}>
              <Text style={styles.lifelineButtonText}>50:50</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <Text style={styles.error}>No questions available</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#90EE90',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  question: {
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  feedback: {
    fontSize: 18,
    color: 'red',
    marginTop: 10,
  },
  lifelines: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  lifelineButton: {
    backgroundColor: '#800080',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  error: {
    fontSize: 18,
    color: 'red',
  },
});

export default Quiz;
