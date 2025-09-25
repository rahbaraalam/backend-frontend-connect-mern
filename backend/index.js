const express = require('express')
const cors = require('cors')
const app = express()
app.use(express.json())
app.use(cors({
    "origin":"http://localhost:5173"
}))
const port = 8000
app.get('/',(req,res)=>{
    res.json(
        {
        "name":"rahbar",
        "age":24,
        "location":"meerut"
        }  
    )
})

app.post('/',(req,res)=>{
    res.send({status:true})
    console.log(req.body);
    
})

app.listen(port, ()=>{console.log(`running at http://localhost:${port}`)})