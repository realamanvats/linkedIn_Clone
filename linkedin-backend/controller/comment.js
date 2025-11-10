const CommentModel = require('../models/comment');
const PostModel = require('../models/post');
const NotificationModal = require('../models/notification');

exports.commentPost = async(req,res)=>{
    try{
        const {postId,comment} = req.body;
        const userId = req.user._id;

        // 
        // 
        // Please watch video for full code
        // 
        // 

        const populatedComment = await CommentModel.findById(newComment._id).populate('user','f_name headline profilePic');

        const content = `${req.user.f_name} has commented on your Post`;
        const notification = new NotificationModal({sender:userId,reciever:postExist.user._id,content,type:'comment',postId:postId.toString()})
        await notification.save();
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


exports.getCommentByPostId = async(req,res)=>{
    try{
        const {postId} = req.params;
        const isPostExist = await PostModel.findById(postId);
        // 
        // 
        // Please watch video for full code
        // 
        // 
        return res.status(201).json({
            message:"Comments fetched",
            comments:comments
        })
    } catch(err){
        console.error(err);
        res.status(500).json({ error: 'Server error',message:err.message });
    }
}