let users = [
    {name : "Mg Mg",age : 20, salary : 300000},
    {name : "Aung Aung",age : 21, salary : 20000},
    {name : "Tun Tun",age : 22, salary : 350000},
    {name : "Su  Su",age : 23, salary : 40000},
    {name : "Nu Nu",age : 26, salary : 500000},
];


const all = (req,res)=> {
    res.json({
        con : true,
        msg : "All users",
        result : users
    })
};

const add = (req,res,next)=> {
    let newuser = req.body;
    users.push(newuser);
    res.json({
        con : true,
        msg : "User added successfully",
        result : newuser
    })
};

const modify = (req,res,next)=> {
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
};

const drop = (req,res,next)=> {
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
};

const getNameandSalary = (req,res)=>{
    let names = users.map(u => u.name);
    let totalSalary = users.reduce((total,user)=> total +user.salary,0);
    res.json({
        con : true,
        msg : "All User names",
        result : names,
        total_Salary : totalSalary
    })
};

module.exports = {
    all,
    add,
    modify,
    drop,
    getNameandSalary
}