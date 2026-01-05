export async function validTrap(req, res, next) {

    const { username, message } = req.body
    const { password } = req.headers

    const resolve = await fetch('http://localhost:3000/verify', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'username': username,
            'password': password

        }

    })
    
    const data = await resolve.json()
    

    if (data.isMatch === false) {

        return res.status(404).json({

            error: 'username is not valid'

        })

    }

    for (let number = 0; number < message.length - 1; number ++) {

        if (message[number] > message[number + 1]) {

            return res.status(201).json(-1)

        }
    
    }

    next()

}