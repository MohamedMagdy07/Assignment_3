const fs = require('node:fs');
const express = require('express');
const path = require("node:path");
const app = express();
const port = 3000;
const usersFile = path.join(__dirname, 'users.json');

const getUsers =  (path) => {
     const data =  fs.readFileSync(path,'utf8');
     return JSON.parse(data);
 };
const checkEmailExists = (email,users) => {
    return users.some((user)=> user.email === email)
}
const getUserById = (id,users) => {
    return users.find((user)=> user.id == id)
}
const addUser =  (user,users) => {
    return users.push(user);
}

const updateFile =  (data,file) => {
    try {
        fs.writeFileSync(file, JSON.stringify(data), 'utf8');
    }catch(err){
        console.error(err);
    }
}

const updateUser = (user,data) => {
    Object.assign(user,data);
}

let users = getUsers(usersFile);

app.post('/user',express.json(),  (req, res) => {
    if (checkEmailExists(req.body.email,users)) {
        res.send({"Msg":"Email already exists"});
    }else {
        addUser(req.body,users);
        updateFile(users,usersFile);
        res.send({"Msg":"User add successfully"});
    }
})
app.patch('/user/:id',express.json(),  (req, res) => {
    if(getUserById(req.params.id,users)){
        updateUser(getUserById(req.params.id,users),req.body);
        updateFile(users,usersFile);
        res.send({"Msg":"Successfully updated user"});
    }else {
        res.send({"Msg":"Id not found"});
    }
})

app.get('/user/:id',express.json(),  (req, res) => {
    if(getUserById(req.params.id,users)){
        res.send({"user":getUserById(req.params.id,users)});
    }else {
        res.send({"Msg":"Id not found"});
    }
})

app.delete('/user/:id',express.json(),  (req, res) => {
    if(getUserById(req.params.id,users)){
        users = users.filter(user => user.id !== Number(req.params.id));
        updateFile(users,usersFile);
        res.send({"Msg":"User deleted successfully"});
    }else {
        res.send({"Msg":"Id not found"});
    }
})
app.get('/user',express.json(),  (req, res) => {
    res.send({users})
})

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})




// Didnt have time to DO Point 4 & 6
// Will update the repo tmr again same as for postman doc