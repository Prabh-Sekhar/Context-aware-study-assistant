import './Userbox.css'

export default function Userbox({ usericon, message, time }) {
    
    return (
        <>
            <div className="userbox-container">
                <div className="userbox">
                    <div className="user-content">
                        <div className="userbox-body">
                            <p>{message}</p>
                        </div>
                        <p className="time">{time}</p>
                    </div>
                    <img id='userbox-icon' src={usericon} alt="User Icon"/>
                </div>
            </div>
        </>
    )
}