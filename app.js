import express from 'express'
import { route } from './routes/serverRoutes.js'
import 'dotenv/config'
import { createMongo } from './db/connectMongo.js'



createMongo({
  url: process.env.mongo_URL,
  dbname: 'users'
})


const app = express()
app.use(express.json())
app.use('/', route)


app.listen(process.env.PORT, () => {

    console.log(`server running successfully at - http://www.localhost:${process.env.PORT}`);
    
})




