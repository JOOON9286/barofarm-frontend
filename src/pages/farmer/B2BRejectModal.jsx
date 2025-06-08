import "../../styles/pages/Farmer/B2BModalCommon.css"
import axios from "axios"

function B2BRejectModal({ request, onClose, onReject }) {
    if (!request) return null

    const handleReject = async () => {
        try {
            await axios.patch(`http://localhost:8080/api/b2b/reject/${request.id}`)
            onReject()
        } catch (err) {
            console.error("거절 실패:", err)
            alert("거절 처리 중 오류가 발생했습니다.")
        }
    }

    return (
        <div className="b2b-modal-overlay">
            <div className="b2b-modal-content">
                <h3>거절하시겠습니까?</h3>
                <p><strong>{request.orgName}</strong>의 거래 요청을 거절합니다.</p>
                <div className="b2b-modal-actions">
                    <button className="confirm-btn reject" onClick={handleReject}>확인</button>
                    <button className="cancel-btn" onClick={onClose}>취소</button>
                </div>
            </div>
        </div>
    )
}

export default B2BRejectModal