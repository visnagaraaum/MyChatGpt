import "./ChatWindow.css";
import Chat from "./Chat.jsx";

import { MyContext } from "./myContext.jsx";
import { useContext, useState, useEffect,useRef } from "react";
import {ScaleLoader} from "react-spinners";

const ChatWindow = () => {
  
   const {prompt, setPrompt, reply, setReply, thredId,setThredId, setPrevChats, setNewChat} = useContext(MyContext);
    const [loading, setLoading] = useState(false);
    const [isOpen,setIsOpen] = useState(false);
 

  const getReply = async () =>{
  if (!prompt.trim()) return;

  const userMessage = prompt;

    setLoading(true);
    setNewChat(false);

    try{
       const response = await fetch("http://localhost:8080/api/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    message: userMessage,
    ThredId: thredId
  })
});

const data = await response.json();

console.log(data.reply);
setReply(data.reply);


}catch(error){
console.log(error);
}
setLoading(false);

}
    









     //Append new chat to prevChats
    useEffect(() => {
        if(prompt && reply) {
            setPrevChats(prevChats => (
                [...prevChats, {
                    role: "user",
                    content: prompt
                },{
                    role: "assistant",
                    content: reply
                }]
            ));
        }

        setPrompt("");
    }, [reply]);
        
    const hadleLoader = () =>{
      setIsOpen(!isOpen);
    }



const bottomRef = useRef(null);

// useEffect(() => {
//   bottomRef.current?.scrollIntoView({
//     behavior: "smooth"
//   });
// }, [prevChats]);

  return (
    <div className='chatWindow'>
      <div className='navbar'>

       <span>myGpt<i className="fa-solid fa-chevron-down"></i></span> 

        <div className='userIconDiv'>
          <span className='userIcon' onClick={hadleLoader}><i className="fa-solid fa-user"></i></span>

        </div>


      </div>
        {
          isOpen && 
          <div className="dropDown">
            <div className="dropDwonItem"> <i className="fa-solid fa-gear"></i> Setting</div>
            <div className="dropDwonItem"><i className="fa-solid fa-arrow-up"></i>Upagred</div>
            <div className="dropDwonItem"><i className="fa-sharp-duotone fa-solid fa-right-from-bracket"></i>Logout</div>
             </div>
          
          
        }
      
        <Chat></Chat>

       
         {loading && (
            <ScaleLoader
              color="#fff"
              height={25}
              width={3}
              margin={2}
              />
            )}
      


        <div className='chatInput'>

          <div className='inputBox'>
            <input placeholder='Ask anything'
            value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => e.key==='Enter' ?getReply() : ''}
            
            ></input>
            <div id='submit' onClick={getReply}><i className="fa-solid fa-paper-plane"></i></div>

          </div>

          <p>
            myGpt can make mistakes. check important info. see cooki performance    
          </p>

          
        </div>
      
      <div ref={bottomRef}></div>
      
    </div>

    
  )
}

export default ChatWindow
