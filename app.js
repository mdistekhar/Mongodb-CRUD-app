

const express = require('express');
const app = express();


const userModel = require('./usermodel');


app.get('/', (req, res) => {
    res.send('Hello World!');
});


app.get('/create', async (req, res) => {
    let createduser = await userModel.create({
        name: 'Komal Singh',
        username: 'Komal',
        email: 'komal67856@gmail.com'
    })
    res.send(createduser);
});

app.get('/update', async (req, res) => {
    let updateduser = await userModel.findOneAndUpdate({ username: 'faaka' }, { name: 'Dr Faaka Sir' }, { new: true })

    res.send(updateduser);
});


app.get('/read', async (req, res) => {
    let users = await userModel.find();
    res.send(users);
});


app.get('/delete', async (req, res) => {
    let deleteduser = await userModel.findOneAndDelete({ username: 'Komal' });
    res.send(deleteduser);  
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});