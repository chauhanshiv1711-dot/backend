require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT
const githubData ={
    "name": "John Doe",
    "username": "johndoe",
    "bio": "Software developer and open source enthusiast.",
    "location": "San Francisco, CA",
    "email": "john.doe@example.com"
}


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('Hello from Twitter!')
})
app.get('/login',(req,res)=>{  
  res.send('This page is for login!')
})
app.get('/rock',(req,res)=>{
    res.send('This page is for rock!')
})
app.get("/github",(req,res)=>{
    res.json(githubData)
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})



