import uploadOnCloudinary from "../config/cloudinary.js"
import userModel from "../models/user.model.js"


export const getCurrentUser = async (req, res) =>{
      try {
        let userId = req.userId
        
        const user = await userModel.findById(userId).select("-password") // no need password 
        if(!user){
            return res.status(400).json({
                message:"user does not found!"
            })
        }

        return res.status(200).json(user)
        
      } catch (error) {
         return res.status(500).json({
            message:(`get current user error ${error}`)
         })
      }
}


export const editProfile = async (req, res) => {
      try {
        const {name} = req.body;

        let image;
        if(req.file){
            image= await uploadOnCloudinary(req.file.path)
        }

        const user = await userModel.findByIdAndUpdate(req.userId, {
            name,
            image
        }, {new:true})

        if(!user){
            return res.status(400).json({
                message:"user does not found!"
            })
        }

        return res.status(200).json(user)
        
      } catch (error) {
         return res.status(500).json({
            message:(`upload image error ${error}`)
         })
      }
}



export const getOthersUser = async (req, res) =>{
    try {
        const users = await userModel.find({
            _id:{$ne:req.userId}
        }).select("-password")

         return res.status(200).json(users)
        
    } catch (error) {
         return res.status(500).json({
            message:(`other  user error ${error}`)
         })
    }
}


export const search = async (req, res) => {
     try {
        const {query} = req.query
        if(!query){
            return res.status(400).json({
                message:"query is required!"
            })
        }

        const users = await userModel.find({
            $or:[
                {name:{$regex:query, $options:"i"}},
                {userName:{$regex:query, $options:"i"}}
            ]
        })

          return res.status(200).json(users)
        
     } catch (error) {
         return res.status(500).json({
            message:(`search user error ${error}`)
         })
     }
}