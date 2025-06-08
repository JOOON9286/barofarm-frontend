import { useEffect, useState } from "react"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import B2BRequestModal from "./B2BRequestModal"
import B2BApproveModal from "./B2BApproveModal"
import B2BRejectModal from "./B2BRejectModal"
import "../../styles/pages/Farmer/B2BRequests.css"
import axios from "axios"

function FarmerB2BRequests() {
    const [requests, setRequests] = useState([])
    const [selectedRequest, setSelectedRequest] = useState(null)
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [showApproveModal, setShowApproveModal] = useState(false)
    const [showRejectModal, setShowRejectModal] = useState(false)
    const [activeTab, setActiveTab] = useState("pending")

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const response = await axios.get("http://localhost:8080/api/b2b/list")
                const data = response.data
                const mappedData = data.map((item) => ({
                    id: item.id,
                    orgName: item.businessName,
                    manager: item.name,
                    email: item.email,
                    region: `${item.region1} ${item.region2}`,
                    date: new Date(item.createdAt || Date.now()).toISOString().split("T")[0], // createdAt 있으면 사용
                    inquiry: item.inquiry,
                    status: item.status?.toLowerCase() || "pending",
                }))
                setRequests(mappedData)
            } catch (err) {
                console.error("요청 불러오기 실패:", err)
            }
        }
        fetchRequests()
    }, [])

    const filteredRequests = requests.filter(req =>
        activeTab === "pending" ? req.status === "pending" : req.status === "approved"
    )

    const openDetailModal = (request) => {
        setSelectedRequest(request)
        setShowDetailModal(true)
    }

    const openApproveModal = (request) => {
        setSelectedRequest(request)
        setShowApproveModal(true)
    }

    const openRejectModal = (request) => {
        setSelectedRequest(request)
        setShowRejectModal(true)
    }

    const closeAllModals = () => {
        setShowDetailModal(false)
        setShowApproveModal(false)
        setShowRejectModal(false)
        setSelectedRequest(null)
    }

    const handleApprove = async () => {
        try {
            await axios.patch(`http://localhost:8080/api/b2b/approve/${selectedRequest.id}`)
            setRequests(prev =>
                prev.map(req =>
                    req.id === selectedRequest.id ? { ...req, status: "approved" } : req
                )
            )
            closeAllModals()
        } catch (err) {
            console.error("승인 실패:", err)
            alert("승인 중 오류가 발생했습니다.")
        }
    }

    const handleReject = async () => {
        try {
            await axios.patch(`http://localhost:8080/api/b2b/reject/${selectedRequest.id}`)
            setRequests(prev => prev.filter(req => req.id !== selectedRequest.id))
            closeAllModals()
        } catch (err) {
            console.error("거절 실패:", err)
            alert("거절 중 오류가 발생했습니다.")
        }
    }

    return (
        <div className="b2b-requests-page">
            <Header />
            <main className="b2b-requests-wrapper">
                <h2 className="b2b-title">B2B 거래 요청</h2>
                <div className="tab-buttons">
                    <button
                        className={`tab-btn ${activeTab === "pending" ? "active" : ""}`}
                        onClick={() => setActiveTab("pending")}
                    >
                        요청 목록
                    </button>
                    <button
                        className={`tab-btn ${activeTab === "approved" ? "active" : ""}`}
                        onClick={() => setActiveTab("approved")}
                    >
                        승인 거래 완료
                    </button>
                </div>

                <div className="b2b-table-container">
                    {filteredRequests.length === 0 ? (
                        <p className="empty-message">요청된 거래가 없습니다.</p>
                    ) : (
                        <table className="b2b-table">
                            <thead>
                            <tr>
                                <th>기관명</th>
                                <th>담당자</th>
                                <th>이메일</th>
                                <th>지역</th>
                                <th>요청일</th>
                                <th>상세</th>
                                {activeTab === "pending" && (
                                    <>
                                        <th>승인</th>
                                        <th>거절</th>
                                    </>
                                )}
                            </tr>
                            </thead>
                            <tbody>
                            {filteredRequests.map((req, index) => (
                                <tr key={index}>
                                    <td>{req.orgName}</td>
                                    <td>{req.manager}</td>
                                    <td>{req.email}</td>
                                    <td>{req.region}</td>
                                    <td>{req.date}</td>
                                    <td>
                                        <button onClick={() => openDetailModal(req)} className="btn detail">보기</button>
                                    </td>
                                    {activeTab === "pending" && (
                                        <>
                                            <td>
                                                <button onClick={() => openApproveModal(req)} className="btn approve">승인</button>
                                            </td>
                                            <td>
                                                <button onClick={() => openRejectModal(req)} className="btn reject">거절</button>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {showDetailModal && selectedRequest && (
                    <B2BRequestModal request={selectedRequest} onClose={closeAllModals} />
                )}
                {showApproveModal && selectedRequest && (
                    <B2BApproveModal request={selectedRequest} onClose={closeAllModals} onApprove={handleApprove} />
                )}
                {showRejectModal && selectedRequest && (
                    <B2BRejectModal request={selectedRequest} onClose={closeAllModals} onReject={handleReject} />
                )}
            </main>
            <Footer />
        </div>
    )
}

export default FarmerB2BRequests