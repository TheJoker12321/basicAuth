import express from 'express'
import { validUser } from '../middlewere/validUser.js'
import { bcrypt } from '../middlewere/bcrypt.js'
import { db } from '../db/connectMongo.js'


const route = express()

route.post('/signup', validUser, bcrypt, async (req, res) => {

    await db.collection('users').insertOne(req.user)

    res.status(201).json({

        message: 'inserted successfuly',
        newUser: req.user

    })

})


route.get('/verify')






export { route }