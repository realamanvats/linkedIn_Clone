const ConversationModal = require('../models/conversation');
const MessageModal = require('../models/message');



exports.addConversation = async (req, res) => {
    try {
        let senderId = req.user._id;
        let { recieverId, message } = req.body;
        let isConvExist = await ConversationModal.findOne({
            members: { $all: [senderId, recieverId] }
        });
        if (!isConvExist) {

            // 
            // 
            // Please watch video for full code
            // 
            // 
        } else {
            let addMessage = new MessageModal({ sender: req.user._id, conversation: isConvExist._id, message });
            await addMessage.save();
        }

        return res.status(201).json({ message: "Message Sent" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error', message: err.message });
    }
}


exports.getConversation = async (req, res) => {
    try {
        let loggedinId = req.user._id;
        // 
        // 
        // Please watch video for full code
        // 
        // 
        return res.status(200).json({
            message: "Fectched Successfully",
            conversations: conversations
        })
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error', message: err.message });
    }
}