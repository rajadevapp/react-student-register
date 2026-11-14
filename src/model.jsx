
export default function SuccessModal({ isOpen, message, onClose }) {
    if (!isOpen) return null;

    return (
         <div className="overlay">
            <div className="model">
                <div className="model-content">
                    <div className="success-icon">
                        <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <path
                            d="M20 6L9 17L4 12"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    </div>
                    <div className="message">
                        <h3>Success!</h3>
                        <p id="model-content">{message}</p>
                    </div>
                </div>
                <div className="model-btn">
                    <button id="model-btn" onClick={onClose} >OK, Got it</button>
                </div>
            </div>
         </div>
    );
}
