import bcrypt  from 'bcrypt'
import Logger from '../startup/logging'

export const hashPassword = async (password: string): Promise<string> => {
    try {
        const salt = await bcrypt.genSalt(Number(process.env.BCRYPT_SALT_RND))
        const result = await bcrypt.hash(password, salt)
        return result
    } catch (err) {
        Logger.error(err)
        throw new Error('Failed to hash password')
    }
}

export const comparePassword = async (plantTxtPwd: string, hashedPwd: string): Promise<boolean> => {
    try {
        const isMatch = await bcrypt.compare(plantTxtPwd, hashedPwd)
        return isMatch
    } catch (err) {
        Logger.error(err)
        throw new Error('Failed to compare password')
    }
}