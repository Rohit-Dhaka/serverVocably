import nodemailer from 'nodemailer'
import config from '../config/config.js'


const transport = nodemailer.createTransport({
    service: 'gmail',
    secure:false,
    port:587,
    auth:{
        user:config.EMAIL_USER,        
        pass:config.EMAIL_PASS        
    }
})

const sendEmail = async ({to,subject,text,html})=>{
    try{
        const info = await transport.sendMail({
            from:` ${config.EMAIL_USER}`,
            to,
            subject,
            text,
            html
        })
        return info
    }
    catch(error){
        console.log(error)
    }
}
export default sendEmail;