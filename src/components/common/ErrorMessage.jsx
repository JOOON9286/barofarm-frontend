"use client"

import "../../styles/components/common/ErrorMessage.css"

function ErrorMessage({ message, onRetry }) {
    return (
        <div className="error-message">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <p>{message || "데이터를 불러오는 중 오류가 발생했습니다. 다시 시도해주세요."}</p>
            <button onClick={onRetry}>새로고침</button>
        </div>
    )
}

export default ErrorMessage
