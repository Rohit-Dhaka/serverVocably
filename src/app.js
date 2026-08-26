import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import router from './routes/index.js'
const app = express()




app.use(express.json())
// app.use(cors({origin:config.CLIENT_URL, Credential:true}))
app.use(cors())
app.use(morgan())
app.use(helmet())
app.use(cookieParser())
app.use('/api', router)



export default app;