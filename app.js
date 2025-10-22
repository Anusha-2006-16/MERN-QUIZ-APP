const express=require('express');
const app=express();
const userModel=require('./models/user.js');
const quizModel=require('./models/quiz.js');
const methodOverride=require('method-override');
const path=require('path');

app.use(methodOverride("_method"));
app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));
app.set('views', path.join(__dirname, 'views'));

app.get('/',async(req,res)=>{
    res.render("index.ejs");
})

app.get('/signup',async(req,res)=>{
    res.render("signup.ejs");
})

app.post('/register',async(req,res)=>{
    const {name,email,password}=req.body;
    const existingUser=await userModel.findOne({email});
    if(existingUser){
        return res.status(500).send("User already exists");
    }
    const newUser=await userModel.create({
        name,email,password
    });
    console.log(newUser);
    res.redirect(`/quiz/${newUser._id}`);
});
 

app.get('/quiz/:id',async(req,res)=>{
    const {id}=req.params;
    const user=await userModel.findById(id);
    const quizData=await quizModel.find({});
    res.render('quiz.ejs',{user,quizData});
});

app.post('/submit/:id',async(req,res)=>{
    const {id}=req.params;
    const user=await userModel.findById(id);
    const quizData=await quizModel.find({});
    let score=0;
    quizData.forEach((quiz,index)=>{
        const userAnswer=req.body[`question${index}`];
        if(userAnswer === quiz.correctAnswer){
            score++;
        }
    });
    await userModel.findByIdAndUpdate(id,{score});
    res.redirect(`/result/${user._id}`);
});

app.get('/result/:id',async(req,res)=>{
    const { id } = req.params;
  const user = await userModel.findById(id);
  const quizData = await quizModel.find({});
  const total = quizData.length;

  res.render("result.ejs", { user, score: user.score,total: total });
})

app.get('/leaderboard',async(req,res)=>{
    const users=await userModel.find({});
    res.render("leaderboard.ejs",{users});
})

app.listen(3000);