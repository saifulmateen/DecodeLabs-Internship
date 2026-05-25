import express from 'express'

const app = express()

app.use(express.json())

app.get("/users", (req, res)=>{
    res.json({
        'name': 'Saif ul Mateen',
        'age': 24,
        'domain': 'Backend Development'
    })
})

app.post("/users", (req, res)=>{
    const{name, age, domain} = req.body;
    if(!name || !age || !domain) res.status(400).send("All fields are required.");

    res.status(201).send("Data recieved.");
})
app.listen(3000, ()=> {
    console.log("Server is running on port 3000")
})