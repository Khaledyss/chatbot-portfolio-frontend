import { useEffect, useState } from "react";
import axios from 'axios';

import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      text: "Hello! how are you doing today? how may i help you?",
      sender: "bot",
    },

    
  ]);
  useEffect(() => {
    axios.get('')
  })
  const[inputText, setInputText] = useState();
  const handleSend = () => {
    const newMessage = {
      id: chatMessages.length +1,
      text: inputText,
      sender: "user"
    };
    setChatMessages((prev) => [...prev, newMessage]); //Starting a new list everytime
    setInputText("");
  }
    

    
  return (
    <>
      <div className="chatbot-container">
        <p className="welcome">Welcome to the chatbot personal project</p>
        <div className="message-list">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender == "user" ? "user-message" : "bot-message"} `}
            >
              {msg.text}
              
            </div>
          ))}
        </div>
        <div className="chat-input">
          <input
           className="chat-txt"
           value={inputText}
           onChange={(e) => setInputText(e.target.value)}
          ></input>
          <button onClick={handleSend} className="send-btn">Send</button>
        </div>
      </div>
    </>
  );
}

export default App;
