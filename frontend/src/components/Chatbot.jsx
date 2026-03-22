import chatboticon from '../assets/chatbot.png'
import usericon from '../assets/user.png'
import Chatbox from './Chatbox'
import Userbox from './Userbox'
import sendicon from '../assets/send.png'
import './Chatbot.css'

export default function Chatbot() {

    return (
        <>
            <div className="chatbot-container">
                <div className='chatbot'>
                    <div className="chatbot-header">
                        <img id='chatbot-icon' src={chatboticon} alt="Chatbot Icon" />
                        <h1>Personal Study Assistant</h1>    
                    </div>
                    <div className='chatbot-body'>
                        <Chatbox chatboticon={chatboticon} message={"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatibus labore alias at. Consequatur nostrum exercitationem libero rem nesciunt dignissimos modi maxime? Similique nemo sed asperiores fugiat praesentium provident a atque."} time="5:55 PM"/>
                        <Userbox usericon={usericon} message={"blah blah blah blah blah"} time="6:24 PM" />
                        <Chatbox chatboticon={chatboticon} message={"blah blah blah blah blah"} time="6:24 PM"/>
                    </div>
                    <div className="chatbot-footer">
                        <label className="file-upload">+<input type="file" /></label>
                        <input
                            type="text"
                            className="chat-input"
                            placeholder="Type your message..."
                        />
                        <button className="send-btn">➤</button>
                    </div>
                </div>
            </div>
        </>
    )
}