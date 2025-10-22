// models/quiz.js
const quizData = [
  {
    question: "1. What does MERN stand for?",
    options: [
      "MongoDB, Express, React, Node",
      "MySQL, Express, React, Node",
      "MongoDB, Ember, React, Next",
      "MongoDB, Express, Redux, Node"
    ],
    correctAnswer: "MongoDB, Express, React, Node"
  },
  {
    question: "2. Which hook is used for side effects in React?",
    options: ["useEffect", "useState", "useReducer", "useMemo"],
    correctAnswer: "useEffect"
  },
  {
    question: "3. Which of the following is a NoSQL database?",
    options: ["MongoDB", "MySQL", "PostgreSQL", "Oracle"],
    correctAnswer: "MongoDB"
  },
  {
    question: "4. Which method is used to send data to a server?",
    options: ["GET", "POST", "DELETE", "PUT"],
    correctAnswer: "POST"
  },
  {
    question: "5. In React, what is used to pass data from parent to child components?",
    options: ["Props", "State", "Refs", "Context"],
    correctAnswer: "Props"
  },
  {
    question: "6. Which command is used to start a Node.js server?",
    options: [
      "npm install",
      "node app.js",
      "npm run start-server",
      "start node"
    ],
    correctAnswer: "node app.js"
  },
  {
    question: "7. Which of the following is true about Express.js?",
    options: [
      "It is a frontend framework",
      "It is used for backend and APIs",
      "It is a database system",
      "It is a CSS library"
    ],
    correctAnswer: "It is used for backend and APIs"
  },
  {
    question: "8. What is the default port number for MongoDB?",
    options: ["27017", "3000", "8080", "5000"],
    correctAnswer: "27017"
  },
  {
    question: "9. Which tag is used in EJS to output dynamic data?",
    options: ["<%= %>", "{{}}", "${}", "<% %>"],
    correctAnswer: "<%= %>"
  },
  {
    question: "10. Which React feature allows multiple components to share data without passing props?",
    options: ["Context API", "Redux", "Hooks", "Fragments"],
    correctAnswer: "Context API"
  }
];

module.exports = quizData;
