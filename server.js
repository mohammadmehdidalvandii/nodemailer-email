const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

app.use(bodyParser.json());
app.use(express.json());


// config setting nodemailer
const transporter = nodemailer.createTransport({
    service:'gmail',
    auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// route send mail

app.post('/send',(req,res)=>{
    const {to , subject , text} = req.body;
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject,
        text
    };

    transporter.sendMail(mailOptions,(error, info)=>{
        if(error){
            console.log("error=>" ,error)
            res.status(500).json({
                message:"Error sending email",
                error:error.message,
            })
        }else{
            console.log("Email sent" + info.response);
            res.json({
                message:"Email Sent successfully"
            })
        }
    })

});





// start sever
const port = 3000
app.listen(port , ()=>{
    console.log(`Server running on port ${port}`)
})
