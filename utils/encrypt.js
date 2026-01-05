import bcrypt from 'bcrypt'


export async function createHash(code, numberTime = 10) {

    const hashed = await bcrypt.hash(code, numberTime)
    return hashed
    
}


export async function verify(code, codeHashed) {

    const isMatch = await bcrypt.compare(code, codeHashed)
    return isMatch
    
}