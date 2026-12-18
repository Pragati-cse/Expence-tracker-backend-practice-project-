const express = require("express");
const expenseRoutes = require("./routes/expenseRoutes");
const userRoutes = require("./routes/userRoutes");

// for use that express calls
const app = express();

const PORT = 5000;

// response get in json format if we dont use it then res dont get display (parse it )(miidleware)
app.use(express.json());

//(middlware)  for that methods of routes get etc
app.use((req,res,next) =>{
    console.log(req.method, req.url);
    next();
})

// first route from expemse route 
// we write on route and here we define both combine crete one endpoint
app.use("/api/expenses", expenseRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req,res) =>{
    res.send("api runnig");
})



app.listen(PORT , ()=>{
    console.log("running");
})