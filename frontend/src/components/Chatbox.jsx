import './Chatbox.css'

export default function Chatbox({ chatboticon, message, time }) {
    
    return (
        <>
            <div className="chatbox-container">
                <div className="chatbox">
                    <img id='chatbox-icon' src={chatboticon} alt="Chatbot Icon"/>
                    <div className="chat-content">
                        <div className='chatbox-body'>
                            <p>{message}</p>
                        </div>
                        <p className="time">{time}</p>
                    </div>
                </div>
            </div>
        </>
    )
}