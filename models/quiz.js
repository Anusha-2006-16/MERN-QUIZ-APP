const mongoose=require('mongoose');
const quizData=require('./data.js');

mongoose.connect('mongodb://127.0.0.1:27017/my-quiz-app');

const quizSchema=mongoose.Schema({
    question:String,
    options:[{
        type:String
    }],
    correctAnswer:String
});

const quizModel=mongoose.model("Quiz",quizSchema);

async function insertData(){
     try {
      // optional: clear old data
    const quizInfo = await quizModel.insertMany(quizData);
    console.log('✅ Quiz data inserted successfully!');
    console.log(quizInfo);
    mongoose.connection.close(); // close connection after inserting
  } catch (err) {
    console.error('❌ Error inserting data:', err);
  }
}
 

module.exports=quizModel;

 