//Express

const express = require("express");
const mongoose = require("mongoose");

// Create an instance of express
const app = express();

// Express middleWare
// json data va decode panni eduthukkanum
// json() function gives the middleware
app.use(express.json());

// sample in memory storage  for items
// create pannara oru oru to do list item um intha array kulla tha erukaa poguthuu
// let todos = []; // empty array value initialized

// conncting mongo db
mongoose
  .connect("mongodb://localhost:27017/mern-todoapp")
  // this connect method returns the promise so we wanna catch that
  .then(() => {
    console.log("DB connecteded");
  })
  .catch((err) => {
    console.log(err, "Error from DB");
  });

// Creating TODO scehema
const todoSchema = new mongoose.Schema({
  title: {
    required: true,
    type: String,
  },
  description: String,
});

// creating model
// mongoose model should be singular
const todoModel = mongoose.model("Todo", todoSchema);

// Create a new todo item
app.post("/todos", async (req, res) => {
  const { title, description } = req.body;
  // const newTodo = {
  //   id: todos.length + 1, //0+1 ->1 for 1st element , 1+1 =2 --> 2 for 2nd element , 2+1=3 3--> 3 for 3rd element
  //   title,
  //   description,
  // };
  //  mela erukka api la puthu item create ana udaneyy newTodo variable la pass pannarom
  // new array element ahh todos kulla push pannum
  // todos.push(newTodo);
  //newTodo variable la eruka value  todos ku push aeruchanu pakkanu
  // console.log(todos);  ipo  varakkum namma newTodo kagara variable la data va push pannnitu erunthoo ipo mongo db ku push pannaa porom

  try {
    const newTodo = new todoModel({ title, description });
    await newTodo.save();
    // res  - res kulla status code anuppalam
    res.status(201).json(newTodo);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
    // json({message: error.message}) -->error mgs for showing frontend
  }
});
// Get all items
// now  we want to get a data from mongo db
app.get("/todos", async (req, res) => {
  try {
    const todos = await todoModel.find();
    res.json(todos);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// update todo item
// Put the update pananrakana route
// put route ku kurippita data oda id theva paduthuu
// "todos/:id" -->:id (:kuduthaleyy oru parameter ahhh id intha uri ku vanthu serumnu sollarathuu)
app.put("/todos/:id", async (req, res) => {
  try {
    const { title, description } = req.body;
    // (intha (:id) parameter la erunthuu namma params muliyamaa id ahh vangaa porom )
    //  req.params.id -->ithula eruka id ahh vangi namma id kagara variable la vekka porom
    const id = req.params.id;
    //  id um title, description  input data um eduthuttu poe update panna porom athuku nammaku model thevai paduthu
    // because athula than function eruku
    // findByIdAndUpdate() -->ithula
    //  1st parameter vanthu kurippita id value
    // 2.kudukka porathu document-->antha document la id kaana pudhu values ah set panni vechurukanum athu object ah erukanu { title, description }
    // findByIdAndUpdate ( )method -- vanthu id ahh kandupuduchuu pudhu values ah update panniruu
    // update panni muduchaa udeneyyy nammaku oru document ahh return pannum , return pannarathuu namma updataedTodo inthaa variable la vangi vechukkarom
    // id kaana document eruntha thaan values ahh poee athula update pannum , apdi oru data illatii ennu kandupudikkalanu sollum
    // updataedTodo -->ithu vantuu null apdinu kaatum
    const updataedTodo = await todoModel.findByIdAndUpdate(
      id,
      {title, description,},
      {new: true}
    );
    // data illani na if condition naadakkum because of ! operator
    if (!updataedTodo) {
      // oruvela updataedTodo illa apdinaa namma program ahh stop panna porom thenn status ahh 404 nu solla porom
      // 404 naa anga data veyy ilaaa nu artham
      return res.status(404).json({ message: "Todo Not Found" });
    }
    // data eruntha
    res.json(updataedTodo);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
});

// Delete 
// findByIdAndDelete(database operation seiyaranala try catch kulla vechukkanum)
app.delete('/todos/:id',async(req,res)=>{
  try{
    const id=req.params.id;
  // modern function
  await todoModel.findByIdAndDelete(id)
  // 204 na task ah successfulla muduchuttom ana content ethum return panna mattom
  res.status(204).end()
 }catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }

})




// start the server
const port = 3000;
app.listen(port, () => {
  console.log(`server listing to Port ${port}`);
});
