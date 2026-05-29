

import express from "express"


const app = express()

app.get('/', (req, res) => {
    res.send('Helló')
})


app.get('/employees', (req, res) => {
    res.json({
        success: true,
        data: [
            {id: 1, employee: "Erős István"},
            {id: 2, employee: "valaki"},

        ]
    })
})

export default app