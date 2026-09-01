import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput'
import { ChatMessages } from './components/ChatMessages';
import {Chatbot} from 'supersimpledev';


import './App.css'


      

       

function App () {
       const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || '');
          //const [chatMessages, setChatMessages] = array;
            // const chatMessages = array[0];
          // const setChatMessages = array[1];
      useEffect(() => {
        Chatbot.addResponses({
          AssalamoAlaikum: 'Walaikum Salam Warahmatullah wa brakatohu!',
          'kia haal hain': 'Alhamdulilah! Aap sunae. kheriat se hn?',
          'baby te shay i koi nhi': 'Mehrbani kr k ek manazra rakh lety hn ispe',
          'apka name': 'Mufti Tariq Masood'
        });
      }, []);

      useEffect(() => {
                localStorage.setItem('messages', JSON.stringify(chatMessages));
              }, [chatMessages]);
     
      

        return (
            <>
            <div className="app-container">
              {chatMessages.length === 0 && (
                <p className="welcome-message">Welcome to the chatbot project! Send a message using the text box below.</p>
              )}
              
              <ChatMessages 
                chatMessages = {chatMessages}
                setChatMessages = {setChatMessages}
              />
              <ChatInput 
                chatMessages = {chatMessages}
                setChatMessages = {setChatMessages}
              />
            </div>
          </>
        )
      }  

export default App
