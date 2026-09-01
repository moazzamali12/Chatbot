import { useState } from 'react';
import {Chatbot} from 'supersimpledev';
import LoadingSpinnerImage from '../assets/loading-spinner.gif';
import dayjs from 'dayjs'
import './ChatInput.css';



export function ChatInput ({chatMessages, setChatMessages}) {

        const [inputText, setInputText] = useState('');
        const [isLoading, setIsLoading] = useState(false);

        function saveInputText (event) {
          
          setInputText(event.target.value);
        }
        function handleKeyDown (event) {
          if(event.key === 'Escape') {
            setInputText('');
          }
          else if(event.key === 'Enter') {
            sendMessage();
          }
        }
        async function sendMessage () {
          if (isLoading || inputText === '') {
            return;
          }

          setIsLoading(true);

           const time = dayjs().valueOf();
         const currentTime = dayjs(time).format('h:mma');
          
         const newChatMessages = [
                ...chatMessages,
                {
                  message: inputText,
                  sender: 'user',
                  id: crypto.randomUUID(),
                  time: currentTime
                }
              ];

              setChatMessages(newChatMessages);

              
              setInputText('');

              
                setChatMessages([
                    ...newChatMessages,
                    {
                      message: <img src={LoadingSpinnerImage} className="loading-spinner" />,
                      sender: 'robot',
                      id: crypto.randomUUID(),
                      
                    }
                  ]);
              
                
                
              
              const response =await Chatbot.getResponseAsync(inputText);
               

              
              setChatMessages([
                ...newChatMessages,
                {
                  message: response,
                  sender: 'robot',
                  id: crypto.randomUUID(),
                  time: currentTime
                }
              ]);
              setIsLoading(false);


              
        }

        function clearMessages () {
        setChatMessages([]);
        
      }
        

        return (
          <>
            <div className="chat-input-container">
              <input 
                placeholder="Send a message to Chatbot" 
                size="35" 
                onChange={saveInputText}
                value={inputText}
                onKeyDown={handleKeyDown}
                className="chat-input"
              />
              <button
                onClick={sendMessage}
                className="send-btn"
              >Send</button>
              <button 
                onClick={clearMessages}
                className="clear-button"
              >Clear</button>
            </div>
          </>
        );
      }

