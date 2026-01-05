import { db } from "../db/connectMongo.js"


export async function validUser(req, res, next) {

    const { username, password } = req.body

    if (!username || !password) {

        return res.status(404).json({

            error: 'you have to enter username and password'
        
        })

    }

    const result = await db.collection('users').find({'username': username}).toArray()

    if (result.length > 0) {

        return res.status(404).json({

            error: 'This username is already exist'

        })

    }

    next()

}