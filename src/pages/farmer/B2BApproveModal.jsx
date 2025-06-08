import "../../styles/pages/Farmer/B2BModalCommon.css"
import axios from "axios"

function B2BApproveModal({ request, onClose, onApprove }) {
    if (!request) return null

    const handleApprove = async () => {
        try {
            await axios.patch(`http://localhost:8080/api/b2b/approve/${request.id}`)
            onApprove()
        } catch (err) {
            console.error("승인 실패:", err)
            alert("승인 처리 중 오류가 발생했습니다.")
        }
    }

    return (
        <div className="b2b-modal-overlay">
            <div className="b2b-modal-content">
                <h3>승인하시겠습니까?</h3>
                <p><strong>{request.orgName}</strong>의 거래 요청을 승인합니다.</p>
                <div className="b2b-modal-actions">
                    <button className="confirm-btn approve" onClick={handleApprove}>확인</button>
                    <button className="cancel-btn" onClick={onClose}>취소</button>
                </div>
            </div>
        </div>
    )
}

export default B2BApproveModal