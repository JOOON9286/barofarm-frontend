"use client"

import { useState } from "react"
import ConfirmationModal from "../common/ConfirmationModal"
import "../../styles/components/admin/AdminB2BManagement.css"

const B2BDetailModal = ({ request, onClose }) => {
    if (!request) return null

    return (
        <div className="b2b-modal-overlay" onClick={onClose}>
            <div className="b2b-modal-content" onClick={(e) => e.stopPropagation()}>
                <h3>상담 요청 상세 정보</h3>
                <div className="modal-details-grid">
                    <div className="row">
                        <span className="label">이름</span>
                        <span className="value">{request.name}</span>
                    </div>
                    <div className="row">
                        <span className="label">직함 및 직책</span>
                        <span className="value">{request.position}</span>
                    </div>
                    <div className="row">
                        <span className="label">기관 및 사업유형</span>
                        <span className="value">{request.businessType}</span>
                    </div>
                    <div className="row">
                        <span className="label">기관 및 사업명</span>
                        <span className="value">{request.businessName}</span>
                    </div>
                    <div className="row">
                        <span className="label">연락처</span>
                        <span className="value">{request.phone}</span>
                    </div>
                    <div className="row">
                        <span className="label">이메일</span>
                        <span className="value">{request.email}</span>
                    </div>
                    <div className="row">
                        <span className="label">지역</span>
                        <span className="value">{`${request.region1} ${request.region2}`}</span>
                    </div>
                    <div className="row">
                        <span className="label">세부지역</span>
                        <span className="value">{request.detailAddress}</span>
                    </div>
                    <div className="row full-width">
                        <span className="label">상담내용</span>
                        <span className="value">{request.inquiry || "내용 없음"}</span>
                    </div>
                    <div className="row">
                        <span className="label">신청일</span>
                        <span className="value">{request.createdAt}</span>
                    </div>
                </div>
                <button className="b2b-modal-close-btn" onClick={onClose}>
                    닫기
                </button>
            </div>
        </div>
    )
}

const AdminB2BManagement = () => {
    const [requests, setRequests] = useState([
        {
            id: 1,
            name: "김민수",
            position: "구매팀장",
            businessType: "restaurant",
            businessName: "맛있는 레스토랑",
            phone: "010-1234-5678",
            email: "minsu.kim@restaurant.com",
            region1: "서울특별시",
            region2: "강남구",
            detailAddress: "테헤란로 123",
            inquiry: "신선한 유기농 채소를 정기적으로 공급받고 싶습니다. 주 3회 배송 가능한지 문의드립니다.",
            createdAt: "2024-01-15",
            status: "pending",
        },
        {
            id: 2,
            name: "이지은",
            position: "대표",
            businessType: "cafe",
            businessName: "카페 그린",
            phone: "010-2345-6789",
            email: "jieun@cafegreen.com",
            region1: "경기도",
            region2: "성남시",
            detailAddress: "분당구 정자동 456",
            inquiry: "로컬 농산물을 활용한 메뉴 개발을 위해 다양한 제철 과일과 채소 공급을 원합니다.",
            createdAt: "2024-01-18",
            status: "approved",
        },
        {
            id: 3,
            name: "박준호",
            position: "식자재팀 과장",
            businessType: "hotel",
            businessName: "그랜드 호텔",
            phone: "010-3456-7890",
            email: "junho.park@grandhotel.com",
            region1: "부산광역시",
            region2: "해운대구",
            detailAddress: "우동 789",
            inquiry:
                "호텔 레스토랑에서 사용할 프리미엄 농산물 공급 업체를 찾고 있습니다. 대량 구매 가능 여부와 가격 협의 부탁드립니다.",
            createdAt: "2024-01-20",
            status: "pending",
        },
        {
            id: 4,
            name: "최수진",
            position: "급식팀장",
            businessType: "company",
            businessName: "테크 코리아",
            phone: "010-4567-8901",
            email: "sujin.choi@techkorea.com",
            region1: "서울특별시",
            region2: "마포구",
            detailAddress: "상암동 월드컵북로 321",
            inquiry: "직원 500명 규모의 사내 급식을 위한 신선 농산물 공급 계약을 원합니다.",
            createdAt: "2024-01-22",
            status: "rejected",
        },
        {
            id: 5,
            name: "정현우",
            position: "구매담당",
            businessType: "retail",
            businessName: "프레시 마트",
            phone: "010-5678-9012",
            email: "hyunwoo@freshmart.com",
            region1: "인천광역시",
            region2: "남동구",
            detailAddress: "구월동 654",
            inquiry: "지역 농산물 직거래를 통한 매장 입점을 희망합니다. 정기 공급 조건 협의 요청드립니다.",
            createdAt: "2024-01-25",
            status: "approved",
        },
        {
            id: 6,
            name: "강민지",
            position: "사업개발팀",
            businessType: "other",
            businessName: "헬시 푸드",
            phone: "010-6789-0123",
            email: "minji.kang@healthyfood.com",
            region1: "대전광역시",
            region2: "유성구",
            detailAddress: "봉명동 987",
            inquiry: "건강식 도시락 사업을 위한 유기농 농산물 공급처를 찾고 있습니다. 샘플 제공 가능한지 문의드립니다.",
            createdAt: "2024-01-28",
            status: "pending",
        },
    ])
    const [activeTab, setActiveTab] = useState("all")
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [showConfirmModal, setShowConfirmModal] = useState(false)
    const [selectedRequest, setSelectedRequest] = useState(null)
    const [modalType, setModalType] = useState("")

    // useEffect(() => {
    //   const fetchRequests = async () => {
    //     try {
    //       const response = await axios.get("http://localhost:8080/api/b2b/list")
    //       const data = response.data.map((item) => ({
    //         id: item.id,
    //         name: item.name,
    //         position: item.position,
    //         businessType: item.businessType,
    //         businessName: item.businessName,
    //         phone: item.phone,
    //         email: item.email,
    //         region1: item.region1,
    //         region2: item.region2,
    //         detailAddress: item.detailAddress,
    //         inquiry: item.inquiry,
    //         createdAt: new Date(item.createdAt || Date.now()).toISOString().split("T")[0],
    //         status: item.status?.toLowerCase() || "pending",
    //       }))
    //       setRequests(data)
    //     } catch (err) {
    //       console.error("B2B 요청 불러오기 실패:", err)
    //     }
    //   }
    //   fetchRequests()
    // }, [])

    const filteredRequests = requests.filter((req) => {
        if (activeTab === "all") return true
        return req.status === activeTab
    })

    const openDetailModal = (request) => {
        setSelectedRequest(request)
        setShowDetailModal(true)
    }

    const handleActionClick = (type, request) => {
        setModalType(type)
        setSelectedRequest(request)
        setShowConfirmModal(true)
    }

    const handleApprove = async () => {
        try {
            // await axios.patch(`http://localhost:8080/api/b2b/approve/${selectedRequest.id}`)
            setRequests((prev) => prev.map((req) => (req.id === selectedRequest.id ? { ...req, status: "approved" } : req)))
            alert("상담 요청이 승인되었습니다.")
            closeAllModals()
        } catch (err) {
            console.error("승인 실패:", err)
            alert("승인 중 오류가 발생했습니다.")
        }
    }

    const handleReject = async () => {
        try {
            // await axios.patch(`http://localhost:8080/api/b2b/reject/${selectedRequest.id}`)
            setRequests((prev) => prev.map((req) => (req.id === selectedRequest.id ? { ...req, status: "rejected" } : req)))
            alert("상담 요청이 거절되었습니다.")
            closeAllModals()
        } catch (err) {
            console.error("거절 실패:", err)
            alert("거절 중 오류가 발생했습니다.")
        }
    }

    const closeAllModals = () => {
        setShowDetailModal(false)
        setShowConfirmModal(false)
        setSelectedRequest(null)
        setModalType("")
    }

    const getBusinessTypeLabel = (type) => {
        const types = {
            restaurant: "식당/레스토랑",
            cafe: "카페/베이커리",
            hotel: "호텔/리조트",
            company: "기업/단체급식",
            retail: "소매/유통",
            other: "기타",
        }
        return types[type] || type
    }

    return (
        <div className="admin-member-list-container">
            <h2 className="admin-member-title">B2B 상담 관리</h2>

            <div className="chip-group-container new-chip-layout">
                <div className="chip-group">
                    {["all", "pending", "approved", "rejected"].map((tab) => (
                        <div key={tab} className={`chip ${activeTab === tab ? "selected" : ""}`} onClick={() => setActiveTab(tab)}>
                            {tab === "all" ? "전체" : tab === "pending" ? "대기중" : tab === "approved" ? "승인됨" : "거절됨"}
                        </div>
                    ))}
                </div>
            </div>

            <div className="admin-approval-table-wrapper">
                <table className="member-table">
                    <thead>
                    <tr>
                        <th>신청일</th>
                        <th>기관명</th>
                        <th>담당자</th>
                        <th>사업유형</th>
                        <th>연락처</th>
                        <th>이메일</th>
                        <th>지역</th>
                        <th>상태</th>
                        <th>상세</th>
                        <th>승인</th>
                        <th>거절</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredRequests.map((req) => (
                        <tr key={req.id}>
                            <td>{req.createdAt}</td>
                            <td>{req.businessName}</td>
                            <td>{req.name}</td>
                            <td>{getBusinessTypeLabel(req.businessType)}</td>
                            <td>{req.phone}</td>
                            <td>{req.email}</td>
                            <td>{`${req.region1} ${req.region2}`}</td>
                            <td>
                  <span className={`admin-product-status status-${req.status}`}>
                    {req.status === "approved" ? "승인됨" : req.status === "rejected" ? "거절됨" : "대기중"}
                  </span>
                            </td>
                            <td>
                                <button className="table-btn view" onClick={() => openDetailModal(req)}>
                                    보기
                                </button>
                            </td>
                            <td>
                                <button
                                    className="table-btn approve"
                                    onClick={() => handleActionClick("approve", req)}
                                    disabled={req.status === "approved"}
                                >
                                    승인
                                </button>
                            </td>
                            <td>
                                <button
                                    className="table-btn delete"
                                    onClick={() => handleActionClick("reject", req)}
                                    disabled={req.status === "rejected"}
                                >
                                    거절
                                </button>
                            </td>
                        </tr>
                    ))}
                    {filteredRequests.length === 0 && (
                        <tr>
                            <td colSpan="11" className="no-data">
                                해당 상태의 상담 요청이 없습니다.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            <div className="admin-list-pagination">
                <button>&lt;</button>
                <button className="active">1</button>
                <button>&gt;</button>
            </div>

            {showDetailModal && selectedRequest && <B2BDetailModal request={selectedRequest} onClose={closeAllModals} />}

            <ConfirmationModal
                show={showConfirmModal}
                title={`상담 요청 ${modalType === "approve" ? "승인" : "거절"}`}
                message={`${selectedRequest?.businessName}의 상담 요청을 ${modalType === "approve" ? "승인" : "거절"}하시겠습니까?`}
                onConfirm={modalType === "approve" ? handleApprove : handleReject}
                onCancel={closeAllModals}
                confirmText={modalType === "approve" ? "승인" : "거절"}
                cancelText="취소"
                confirmColor={modalType === "approve" ? "#2b8a3e" : "#dc3545"}
            />
        </div>
    )
}

export default AdminB2BManagement
