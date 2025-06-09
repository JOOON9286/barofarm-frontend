import "../../styles/components/common/LoadingSpinner.css"

function LoadingSpinner() {
    return (
        <div className="loading-container">
            <div className="loading-dots">
                <div className="dot"></div>
                <div className="dot"></div>
                <div className="dot"></div>
            </div>
            <div className="loading-text">로딩 중...</div>
        </div>
    )
}

export default LoadingSpinner
