const express = require('express');

const app = express();
app.use(express.json());
const PORT = 3000;

let users = [
    {name : "Mg Mg",age : 20, salary : 300000},
    {name : "Aung Aung",age : 21, salary : 20000},
    {name : "Tun Tun",age : 22, salary : 350000},
    {name : "Su  Su",age : 23, salary : 40000},
    {name : "Nu Nu",age : 26, salary : 500000},
];

app.get("/users",(req,res)=> {
    res.json({
        con : true,
        msg : "All users",
        result : users
    })
})

app.post("/users",(req,res,next)=> {
    let newuser = req.body;
    users.push(newuser);
    res.json({
        con : true,
        msg : "User added successfully",
        reuslt : newuser
    })
})

app.patch("/users",(req,res,next)=> {
    let name = req.body.name;
    let salary = req.body.salary;
    let findUser = users.find(u => u.name === name);
    if(findUser){
        findUser.salary = salary;
        res.json({
            con : true,
            msg : "Salary updated successful",
            result : findUser
        })
    }else {
        next(new Error("No user with that name"));
    }
})

app.delete("/users/:name",(req,res,next)=> {
    let name = req.params.name;
    let findUser = users.find(u => u.name === name);
    if(findUser){
        users = users.filter(u => u != findUser);
        res.json({
            con : true,
            msg : "User deleted Successfully",
            result : users
        })
    }else{  
        next(new Error("No user with that name"));
    }
})

app.get("/users/names",(req,res)=>{
    let names = users.map(u => u.name);
    let totalSalary = users.reduce((total,user)=> total +user.salary,0);
    res.json({
        con : true,
        msg : "All User names",
        result : names,
        total_Salary : totalSalary
    })
})

app.listen(PORT,(req,res)=> {
    console.clear();
    console.log(`Server is running at PORT ${PORT}`)
})