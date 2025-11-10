
const NotificationModal = require('../models/notification')



exports.getNotification = async(req,res)=>{
    try{
        let ownId = req.user._id;
        // 
        // 
        // Please watch video for full code
        // 
        // 
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'Server error',message:err.message });
    }
}

exports.updateRead = async(req,res)=>{
    try{
        const {notificationId} = req.body;
        // 
        // 
        // Please watch video for full code
        // 
        // 
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'Server error',message:err.message });
    }
}


exports.activeNotify = async(req,res)=>{
    try{
        let ownId = req.user._id;
        // 
        // 
        // Please watch video for full code
        // 
        // 
    }catch(err){
        console.error(err);
        res.status(500).json({ error: 'Server error',message:err.message });
    }
}