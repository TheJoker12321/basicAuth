import { createHash } from '../utils/encrypt.js'



export async function bcrypt(req, res, next) {

    const { username, password } = req.body

    const hashedPassword = await createHash(password, 8)

    req.user = {

        username,
        password: hashedPassword

    }

    next()
    
}