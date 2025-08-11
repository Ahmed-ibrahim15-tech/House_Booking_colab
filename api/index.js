const express = require('express')
const DBconnection = require('./config/DBConnection')
const dotenv = require('dotenv')
const cookieParser = require('cookie-parser')
const bodyParser = require('body-parser')
const expressSession = require('express-session')
const passport = require('passport')
const seller = require('./routes/seller.route')
const auth = require('./routes/auth.route')
const user = require('./routes/user.route')
const admin = require('./routes/admin.route')
dotenv.config()

const port = process.env.PORT 

const app = express()
DBconnection()

app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())
app.use(cookieParser())
app.use(expressSession({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false
}))
app.use(passport.initialize())
app.use(passport.session())
app.use('/uploads', express.static('uploads'))

app.use('/api/v1',seller)
app.use('/api/v1',auth)
app.use('/api/v1',user)
app.use('/api/v1',admin)


app.get('/',(req,res)=>{
    res.send(`<h1 style="color:red">welcome home</h1>`)
})

app.listen(port, (req,res)=>{
    console.log(`server running at  http://localhost:${port}`)
})