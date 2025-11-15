import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { View, Text, Image, Button, Alert, ScrollView, StyleSheet, TouchableOpacity} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const Question = ({ image, options, selectedValue, onValueChange, questionText }) => {
  return (
    <View style={styles.questionContainer}>

      {/* ROW: IMAGE + TEXT/PICKER */}
      <View style={styles.rowContainer}>

        {/* IMAGE */}
        <Image source={image} style={styles.image} />

        {/* TEXT + PICKER */}
        <View style={styles.rightSide}>
          <Text style={styles.questionText}>{questionText}</Text>

          <Picker
            selectedValue={selectedValue}
            onValueChange={onValueChange}
            style={styles.picker}
          >
            <Picker.Item label="Choose an option..." value="" />
            {options.map((option, index) => (
              <Picker.Item key={index} label={option} value={option} />
            ))}
          </Picker>
        </View>

      </View>
    </View>
  );
};

export default function App() {
  const [answers, setAnswers] = useState({ q1: '', q2: '', q3: '', q4: '' });

  const correctAnswers = {
    q1: 'Changbin',
    q2: 'Leeseo',
    q3: 'Seventeen',
    q4: 'Perfect Night'
  };

  const handleSubmit = () => {
    let score = 0;
    if (answers.q1 === correctAnswers.q1) score++;
    if (answers.q2 === correctAnswers.q2) score++;
    if (answers.q3 === correctAnswers.q3) score++;
    if (answers.q4 === correctAnswers.q4) score++;

    let message = `You have ${score} correct answer${score !== 1 ? 's' : ''}!`;

    if (score === 4) message += '\nEXCELLENT!';
    else if (score === 3) message += '\nWell done, aim for full score next time!';
    else if (score === 2) message += '\nDecent Score, keep it up!';
    else message += '\nYou can do better next time.';

    Alert.alert('Quiz Result', message, [{ text: 'OK' }]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>KPOP Idol Quiz</Text>

      {/* ALL QUESTIONS BOX */}
      <View style={styles.allQuestionsContainer}>

        <Question
          image={require('./img/Changbin.png')}
          questionText="Which KPOP idol is this?"
          options={['Bang Chan', 'Felix', 'Changbin']}
          selectedValue={answers.q1}
          onValueChange={(val) => setAnswers({ ...answers, q1: val })}
        />

        <Question
          image={require('./img/Leeseo.png')}
          questionText="Which KPOP idol is this?"
          options={['Gaeul', 'Leeseo', 'Liz']}
          selectedValue={answers.q2}
          onValueChange={(val) => setAnswers({ ...answers, q2: val })}
        />

        <Question
          image={require('./img/Mingyu.png')}
          questionText="Which KPOP Group is this person part of?"
          options={['Enhypen', 'BTS', 'Seventeen']}
          selectedValue={answers.q3}
          onValueChange={(val) => setAnswers({ ...answers, q3: val })}
        />

        <Question
          image={require('./img/Yunjin.png')}
          questionText="Which song does this KPOP Idol sing/dance?"
          options={['Perfect Night', 'Savage', 'Magnetic']}
          selectedValue={answers.q4}
          onValueChange={(val) => setAnswers({ ...answers, q4: val })}
        />

      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={handleSubmit}>
          <Text style={styles.buttonText}>SUBMIT</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'lightpink',
  },

  title: {
    fontWeight: "bold",
    color: 'black',
    textAlign: 'center',
    marginTop: 50,
    marginHorizontal: 30,
    borderWidth: 3,
    fontSize: 30,
    backgroundColor: "white",
    borderRadius: 15,
    borderColor: "grey"
  },

  allQuestionsContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: 'grey',
    marginTop: 30,
    marginBottom: 30,
  },

  questionContainer: {
    backgroundColor: 'lightblue',
    padding: 15,
    marginVertical: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'grey',
  },

  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 130,
    height: 130,
    borderRadius: 10,
    borderWidth: 2,
    marginRight: 15,
    borderColor: "grey"
  },

  rightSide: {
    flex: 1,
  },

  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
  },

  picker: {
    backgroundColor: 'white',
    borderRadius: 5,
  },

  buttonContainer: {
    marginVertical: 20,
    marginBottom: 100,
    borderWidth: 5,
    borderColor: "grey",
    borderRadius: 5,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    backgroundColor: "lightblue",
    textAlign: "center"

  }
});
