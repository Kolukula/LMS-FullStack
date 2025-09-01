import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js'
import { clerkWebhooks } from './controllers/webhooks.js'
import instructorRouter from './routes/instructorRoutes.js'
import { clerkMiddleware } from '@clerk/express'
import connectCloudinary from './configs/cloudinary.js'

//initializing app
const app = express()

//Connect to db
await connectDB() 
await connectCloudinary()  

//middlewares
app.use(cors())
app.use(clerkMiddleware()) 
  
//Routes
app.get('/',(req,res)=> res.send("API working"))
app.post('/clerk', express.json(), clerkMiddleware(), async (req, res) => {
    try {
        const { data, type } = req.body;

        if (type === 'user.created') {
            const existingUser = await User.findById(data.id);
            if (existingUser) {
                return res.status(200).json({ message: 'User already exists' });
            }

            const newUser = new User({
                _id: data.id, // Clerk ID as _id
                name: `${data.first_name || ''} ${data.last_name || ''}`.trim(),
                email: data.email_addresses[0].email_address,
                imageUrl: data.image_url || null
            });

            await newUser.save();
            console.log('New user stored:', newUser);

            return res.status(201).json({ message: 'User stored successfully' });
        }

        res.status(400).json({ message: 'Unhandled event type' });
    } catch (error) {
        console.error('Error storing user:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});
app.get('/api/instructor', express.json(), instructorRouter)

//port
const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})