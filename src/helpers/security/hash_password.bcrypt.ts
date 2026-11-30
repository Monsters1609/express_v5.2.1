import * as bcrypt from 'bcrypt';
const hashPassword = async (password: string) => {
    const saltRounds = await bcrypt.genSalt(12);
    return await bcrypt.hash(password, saltRounds);
};

const checkPassword = (password: string, encryptPass: string) => {
    return bcrypt.compare(password, encryptPass);
};
export { hashPassword, checkPassword };
