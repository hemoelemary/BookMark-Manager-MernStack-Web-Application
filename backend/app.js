const express = require('express');
const app = express();
const {connection,model,bookMarkModel} = require('./db/db')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const cors = require('cors')

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))

app.post('/api/register',async(req,res)=>{
    
    const {name,email,password}=req.body;
    
    try{
        const user = await model.create({
            name:name,
            email:email,
            password:await bcrypt.hash(password,10)
        })
        return res.status(201).json({
            user:user
        })
    }catch(err){
        if (err.code == 11000){
            return res.status(401).json({message:'email user before login'})
        }else{
            return res.status(500).json({
                message:'internal server error'
            })
        }
    } 
})

app.post('/api/login',async(req,res)=>{
    const {email,password}=req.body
    try{
        const user = await model.findOne({email:email});
        if(user){
            const isMatch= await bcrypt.compare(password,user.password);
            if(isMatch){
                const token = jwt.sign({id:user._id},'SECRET',{expiresIn:'1d'});
                res.cookie('token',token,{httpOnly: true,secure: false, sameSite: 'lax',maxAge: 24 * 60 * 60 * 1000})
                return res.status(200).json({
                    message:'login successful'
                })
            }else{
                return res.status(401).json({
                    message:'wrong password'
                })
            }
        }else{
            return res.status(404).json({
                message:'account not found'
            })
        }

    }catch(err){
        return res.json({
            message:err
        })
    }
})


const authmiddleware =  (req,res,next)=>{
    try{

        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({
                message:'unautheticated'
            })
        }
        const decode = jwt.verify(token,'SECRET');
        req.user = decode
        next();
    }catch(err){
        return res.status(401).json({
            message:err
        })
    }

}
app.get('/api/me',authmiddleware,async(req,res)=>{
    try{

        const user = await model.findById(req.user.id);
        if(user){
            return res.status(200).json({
                id:req.user.id,
                user:user
            });
        }else{
            return res.status(404).json({
                message:'user not found'
            })
        }
    }catch(err){
        return res.status(500).json({
            message:'error'
        })
    }
})

app.post('/api/logout',authmiddleware,(req,res)=>{
    return res.status(200).clearCookie('token',{
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }).json({
        message:'log out successfully'
    });

})

app.post('/api/bookmark/add',authmiddleware,async (req,res)=>{
    const {title,link,description} = req.body;
    const userId = req.user.id;
    try{
        const bookmark = await bookMarkModel.create({
            userId:userId,
            title:title,
            link:link,
            description:description
        });
        res.status(201).json({
            message:'Created',
            bookmark:bookmark
        })
    }catch(err){
        res.status(500).json({
            message:'internal server error'
        })
    }
})

app.post('api/bookmark/delete',authmiddleware,async(req,res)=>{
    const {id}= req.body;
    try{
        await model.findByIdAndDelete(id);
        res.status(200).json({
            message:'Deleted Successfully'
        })
    }catch(err){
        return res.status(500).json({
            message:'internal server error'
        })
    }

})

app.get('/api/bookmark/get',authmiddleware,async(req,res)=>{
    const id = req.user.id;
    try{
        const find = await bookMarkModel.find({userId:id});
        return res.status(200).json({
            all:find
        })
    }catch(err){
        return res.status(500).json({
            message:'internal server error'
        })
    }
})


app.get('/api/bookmark/user/:id',async(req,res)=>{
    const id = req.params.id;
    try{
        const bookmarks = await bookMarkModel.find({
            userId:id
        });
        res.status(200).json({
            message:'Done',
            all:bookmarks
        })
    }catch(err){
        console.log(err)
    }
    
})

app.get('/api/user/:id',async(req,res)=>{
    const id = req.params.id;
    try{
        const getUserById = await model.findById(id);
        res.status(200).json({
            message:'successed',
            name:getUserById.name
        })
    }catch(err){
        console.log(err)
    }
})

const run = async()=>{
    await connection();    
    app.listen(3000,()=>{
        console.log('running at 3000')
    })
}

run();