import { db } from "../db/connectMongo.js"
import { verify } from "../utils/encrypt.js"


export async function comparePassword(req, res, next) {
    
    const { username, password } = req.headers

    if (!username || !password) {

        return res.status(404).json({

            error: 'you have to enter username and password'
        
        })

    }

    const findUser = await db.collection('users').find({'username': username}).toArray()

    if (findUser.length === 0) {

        return res.status(404).json({

            error: 'username not found'

        })

    }

    const isMatch = await verify(password, findUser[0].password)

    req.user = {

        username,
        isMatch

    }

    next()

}