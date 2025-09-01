import { clerkClient } from '@clerk/express'


//update role to educartor
export const updateRoleToInstructor = async (req, res) =>{
    try{
        const userId =req.auth.userId

        await clerkClient.users.updateUserMetadata(userId, {
            publicMetadata:{
                role: 'instructor',
            }
        })

        res.json({ success: true, message: 'You can publish a course now'})
    } catch(error){
        res.json({ success: false, message: error.message})
    }
}

//Add new Course
// export const addCourse = async (req, res)=>{
//     try{
//         const { courseData } req.body
//         const imgFile = req.file
//         const userId = req.auth.userId
//     } catch (error) {

//     }
// }