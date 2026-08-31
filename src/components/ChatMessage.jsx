
import RobotProfileImage from '../assets/robot1.jpeg';
import UserProfileImage from '../assets/user1.jpeg';
import './ChatMessage.css';


export function ChatMessage ({message, sender, time}) {
        // const message = props.message;
        // const sender = props.sender;

        // const {message, sender} = props;
        /*
        if(sender === 'user') {
          return (
            <div>
              {message}
              <img src="user.png" width="50" />
            </div>
          );
        } 
        */    

            
          return (

            <div className={
              sender === "robot" ? "chat-message-robot" : "chat-message-user"
            }>
              {sender === "robot" && (
                <img src={RobotProfileImage} className="chat-message-profile" />
              )}
              <div className="chat-message-text">
                {message}
                <p className="text-time">{time}</p> 
              </div>
              {sender === "user" && (
                <img src={UserProfileImage} className="chat-message-profile" />
              )}
            </div>
          );
        }

        