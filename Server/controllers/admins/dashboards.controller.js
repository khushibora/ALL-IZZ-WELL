import { Admin } from "../../models/Admins.model.js";
export const getAdminsDataController = async (req, res)=>{
    try {
        const admins = await Admin.find({role: "admin"}).select('-password');  
        res.status(200).json({admins});
    } catch (error) {
        console.log(`error in getAdminsDataController: ${error}`)
        res.status(500).json({error: `error in getAdminsDataController: ${error}`})
    }
}

export const getStudentsDataController = async (req, res)=>{
    try {
        
    } catch (error) {
                console.log(`error in getAdminsDataController: ${error}`)
        res.status(500).json({error: `error in getAdminsDataController: ${error}`})
    }
}

export const getCounsellorsDataController = async (req, res)=>{
    try {
        
    } catch (error) {
                console.log(`error in getAdminsDataController: ${error}`)
        res.status(500).json({error: `error in getAdminsDataController: ${error}`})
    }
}
