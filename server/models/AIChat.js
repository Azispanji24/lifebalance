import mongoose from 'mongoose';

const aiChatSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    question: String,
    answer: String,
  },
  { timestamps: true }
);

const Chat = mongoose.model('Chat', aiChatSchema);
export default Chat;
