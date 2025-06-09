import "../../styles/pages/Farmer/B2BRequestModal.css"

function B2BRequestModal({ request, onClose }) {
    return (
        <div className="b2b-modal-overlay">
            <div className="b2b-modal-content">
                <h3>요청 상세 정보</h3>
                <div className="modal-details-grid">
                    <div className="row">
                        <span className="label">기관명</span>
                        <span className="value">{request.orgName}</span>
                    </div>
                    <div className="row">
                        <span className="label">담당자</span>
                        <span className="value">{request.manager}</span>
                    </div>
                    <div className="row">
                        <span className="label">이메일</span>
                        <span className="value">{request.email}</span>
                    </div>
                    <div className="row">
                        <span className="label">지역</span>
                        <span className="value">{request.region}</span>
                    </div>
                    <div className="row">
                        <span className="label">요청일</span>
                        <span className="value">{request.date}</span>
                    </div>
                    <div className="row">
                        <span className="label">상담내용</span>
                        <span className="value">{request.inquiry || "내용 없음"}</span>
                    </div>
                </div>
                <button className="b2b-modal-close-btn" onClick={onClose}>닫기</button>
            </div>
        </div>
    )
}

export default B2BRequestModal