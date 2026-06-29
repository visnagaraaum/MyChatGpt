import { useState } from 'react'

import './App.css'
import Sidebar from './Sidebar'
import ChatWindow from './ChatWindow'
import Chat from './chat'
import { MyContext } from './myContext.jsx'
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [prompt, setPrompt] = useState("");
  const [reply,setReply] = useState("");
  const [thredId,setThredId]= useState(uuidv4());
   const [prevChats, setPrevChats] = useState([]);
   const [newChat, setNewChat] = useState(true);
   const [allThreds,setAllThreds] = useState([]);

  const providevalues = {
    prompt, setPrompt,
    reply,setReply,
    thredId,setThredId,
    prevChats,setPrevChats,
    newChat,setNewChat,
    allThreds,setAllThreds
  }; 
  return (
    <div className='app'>
      
      <MyContext.Provider value={providevalues}>  
      <Sidebar></Sidebar>
   <ChatWindow></ChatWindow>
   {/* <Chat></Chat> */}
   </MyContext.Provider> 
     
    </div> 
  )
}

export default App
