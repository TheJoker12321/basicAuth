import express from 'express'
import { validUser } from '../middlewere/validUser.js'
import { bcrypt } from '../middlewere/bcrypt.js'
import { db } from '../db/connectMongo.js'
import { comparePassword } from '../middlewere/compare.js'
import { validTrap } from '../middlewere/validTrap.js'


const route = express()

route.post('/signup', validUser, bcrypt, async (req, res) => {

    await db.collection('users').insertOne(req.user)

    res.status(201).json({

        message: 'inserted successfuly',
        newUser: req.user

    })

})


route.get('/verify', comparePassword, (req, res) => {

    res.status(200).json(

        req.user
    
    )

})


route.post('/decode-message', validTrap, (req, res) => {

    const { message } = req.body

    let sumNumbers = 0

    for (const number of message) {

        sumNumbers += number

    }

    res.status(201).json({

        sumNumbers

    })
    
})






export { route }