import React, { useEffect } from 'react'
import "./Sidebar.css";
import { useContext } from 'react';
import { MyContext } from "./myContext.jsx";
import { v4 as uuidv4 } from 'uuid';


const Sidebar = () => {

  const {allThreds,setAllThreds,thredId,setPrompt,setReply,setNewChat,setThredId,setPrevChats} = useContext(MyContext);

  const fetchAllthreds =  async () => {

    try{

      const response = await fetch('http://localhost:8080/api/Thred');
      const res = await response.json();

      const filltedData = res.map(thred =>({thredId :thred.ThredId ,title:thred.title}));
      setAllThreds(filltedData);

    }catch(error){
      console.log(error);
    }

  }

  const createNewChat = () =>{
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setThredId(uuidv4());
    setPrevChats([]);
  }

  const partCularChat = async  (newThredId) =>{

    try{
      const response  = await fetch(`http://localhost:8080/api/Thred/${newThredId}`);
      const res = await response.json();
      // console.log(res);

      setPrevChats(res);
      setNewChat(false);
      setReply(null);
      setThredId(newThredId);

    }catch(error){
      console.log(error);
    }

  }

  const deleteThred = async (deleteThredId) =>{
    try{
      const response = await fetch(`http://localhost:8080/api/Thred/${deleteThredId}`,{method:'DELETE'});
      const res = await response.json();


        setAllThreds(prev =>
      prev.filter(thread => thread.thredId !== deleteThredId)
        );

        // console.log(deleteThredId);
        // console.log(thredId);

        if(deleteThredId === thredId){

          createNewChat();

        }


    }catch(error){
      console.log(error);
    }
  }

  useEffect(()=>{
    fetchAllthreds();
  },[thredId]);

  return (
    <section className='sidebar'>
        <button onClick={createNewChat}>
            <img src='src/assets/blacklogo.png' alt='Gpt logo' className='logo'></img>
            <span><i className="fa-solid fa-pen-to-square"></i> </span>       
            </button>

            <ul className='history'>
             {
              allThreds.map((thred,idx) => (
                <li key={idx} onClick={(e) =>  partCularChat(thred.thredId)} className={thred.thredId === thredId? "highlighted" : ""}>{thred.title} <i className="fa-solid fa-trash" onClick={(e) =>{
                  e.stopPropagation()
                  deleteThred(thred.thredId);
                }} ></i></li>
                
                
              ))
             }
            </ul>

            <div className='sign'>
                <p>By Om &hearts;</p>
            </div>

    </section>
  )
}

export default Sidebar
