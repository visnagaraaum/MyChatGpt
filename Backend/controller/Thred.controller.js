import Thread from "../model/Thred.js";
import airesponce from "../utils/openai.js";

const test = async (req, res) => {
  try {
    const thread = new Thread({
      ThredId: "xyzom2",
      title: "hello world2",
    });

    const response = await thread.save();

    res.send(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to save in db" });
  }
};

const getAllChat = async (req,res) =>{
  try{

    const Threds = await Thread.find({}).sort({upadatedAt :-1});
    res.json(Threds);

  }
  catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to Fetch chats" });
  }
}

const findThread = async (req,res) =>{
  const { ThredId} = req.params;

  try{

    const thred = await Thread.findOne({ ThredId});

    if(!thred){
       res.status(404).json({ error: "Thred is not found" });
    }
    res.json(thred.messages);
    console.log(thred.messages);
    

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to Fetch particular chat" });
  }
}

const deleteThread  = async  (req,res) =>{
  const { ThredId} = req.params;
  try{
    const DeleteThred = await Thread.findOneAndDelete({ ThredId });

    if(!DeleteThred){
      res.status(404).json({error: "Thred is not found"});
    }

res.status(200).json({success: "Thred is successfully Deleted"});
  }catch (err) {
    console.log(err);
    res.status(500).json({ error: "failed to delete particular chat" });
  }
}

const  chatWithUser = async (req,res) =>{

  const {ThredId,message} = req.body;

  if(!ThredId || !message){
   return res.status(400).json({error:"Missing required fild"});
  }
  try{
    let thred = await Thread.findOne({ThredId});

    if(! thred){
        thred = new Thread({
        ThredId,
        title:message,
        messages:[{ role: "user" ,content:message}]
      })

      // await thred.save();
    }else{
       thred.messages.push({ role: "user" ,content:message});
    }

    const aiResponce = await airesponce(message);
    console.log("AI Response:", aiResponce);
  thred.messages.push({ role: "assistant" ,content: aiResponce});
  thred.upadatedAt = new Date();

 await  thred.save();
res.json({reply :aiResponce});


  }catch(err){
    console.log(err);
    res.status(500).json({ error: "something weant wrong" });
  }
}

export default {
  test,
  getAllChat,
  findThread,
  deleteThread,
  chatWithUser,
};