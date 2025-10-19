"use client"

import { useState } from "react"
import "../../styles/pages/admin/CustomerService.css"

const CustomerService = () => {
    const [showRegisterModal, setShowRegisterModal] = useState(false)
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [selectedInquiry, setSelectedInquiry] = useState(null)

    const [searchTerm, setSearchTerm] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [typeFilter, setTypeFilter] = useState("all")

    const [inquiries, setInquiries] = useState([
        {
            id: 1,
            customerId: "user001",
            customerName: "박교현",
            inquiryType: "배송 문의",
            manager: "이현욱",
            status: "처리중",
            memo: "내일 연락 예정",
            date: "09-21",
            phone: "010-1234-1234",
            details: "오이, 당근, 양상추 구매 하였으나\n오이 배송 안감 - 이현욱 농부",
            registrationDate: "09-12",
        },
        {
            id: 2,
            customerId: "user002",
            customerName: "김철수",
            inquiryType: "상품 문의",
            manager: "박지민",
            status: "완료",
            memo: "상품 설명 전달 완료",
            date: "09-20",
            phone: "010-2345-6789",
            details: "유기농 토마토 1kg 구매 문의\n재배 방법 및 인증서 확인 요청",
            registrationDate: "09-18",
        },
        {
            id: 3,
            customerId: "user003",
            customerName: "이영희",
            inquiryType: "환불 문의",
            manager: "최수진",
            status: "처리중",
            memo: "환불 처리 진행 중",
            date: "09-19",
            phone: "010-3456-7890",
            details: "사과 2kg 주문 후 상품 불량으로 환불 요청\n사진 확인 완료, 환불 승인",
            registrationDate: "09-17",
        },
        {
            id: 4,
            customerId: "user004",
            customerName: "정민호",
            inquiryType: "배송 문의",
            manager: "이현욱",
            status: "대기",
            memo: "배송지 변경 요청",
            date: "09-18",
            phone: "010-4567-8901",
            details: "감자 5kg 주문\n배송지 주소 변경 필요 (서울 → 부산)",
            registrationDate: "09-16",
        },
        {
            id: 5,
            customerId: "user005",
            customerName: "최지우",
            inquiryType: "기타 문의",
            manager: "박지민",
            status: "완료",
            memo: "정기 배송 신청 완료",
            date: "09-17",
            phone: "010-5678-9012",
            details: "매주 수요일 신선 채소 정기 배송 신청\n양배추, 브로콜리, 당근 포함",
            registrationDate: "09-15",
        },
    ])

    const [newInquiry, setNewInquiry] = useState({
        customerId: "",
        customerName: "",
        inquiryDetails: "",
        inquiryContent: "",
        registrationDate: "",
    })

    const [editInquiry, setEditInquiry] = useState({
        id: null,
        customerId: "",
        customerName: "",
        inquiryDetails: "",
        inquiryContent: "",
        manager: "",
        memo: "",
        registrationDate: "",
    })

    const handleRegisterClick = () => {
        setShowRegisterModal(true)
    }

    const handleCustomerClick = (inquiry) => {
        setSelectedInquiry(inquiry)
        setShowDetailModal(true)
    }

    const handleInquiryTypeClick = (inquiry) => {
        setSelectedInquiry(inquiry)
        setShowDetailModal(true)
    }

    const handleDetailClick = (inquiry) => {
        setSelectedInquiry(inquiry)
        setShowDetailModal(true)
    }

    const handleEditClick = (inquiry) => {
        console.log("[v0] Edit clicked for inquiry:", inquiry)
        setEditInquiry({
            id: inquiry.id,
            customerId: inquiry.customerId,
            customerName: inquiry.customerName,
            inquiryDetails: inquiry.details,
            inquiryContent: inquiry.inquiryType,
            manager: inquiry.manager,
            memo: inquiry.memo,
            registrationDate: inquiry.registrationDate,
        })
        setShowDetailModal(false)
        setShowEditModal(true)
    }

    const handleCloseModals = () => {
        setShowRegisterModal(false)
        setShowDetailModal(false)
        setShowEditModal(false)
        setSelectedInquiry(null)
    }

    const handleSaveInquiry = () => {
        if (!newInquiry.customerId || !newInquiry.inquiryContent || !newInquiry.inquiryDetails) {
            alert("필수 항목을 모두 입력해주세요.")
            return
        }

        let displayDate = new Date().toLocaleDateString("ko-KR", { month: "2-digit", day: "2-digit" })
        if (newInquiry.registrationDate) {
            const dateObj = new Date(newInquiry.registrationDate)
            displayDate = `${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`
        }

        const newInquiryData = {
            id: inquiries.length + 1,
            customerId: newInquiry.customerId,
            customerName: newInquiry.customerName,
            inquiryType: newInquiry.inquiryContent,
            manager: "미배정",
            status: "대기",
            memo: newInquiry.inquiryDetails,
            date: displayDate,
            phone: "010-0000-0000",
            details: newInquiry.inquiryDetails,
            registrationDate: displayDate,
        }

        setInquiries([newInquiryData, ...inquiries])
        setShowRegisterModal(false)
        setNewInquiry({
            customerId: "",
            customerName: "",
            inquiryDetails: "",
            inquiryContent: "",
            registrationDate: "",
        })
    }

    const handleSaveEdit = () => {
        console.log("[v0] Saving edit:", editInquiry)

        if (!editInquiry.customerId || !editInquiry.inquiryContent || !editInquiry.inquiryDetails) {
            alert("필수 항목을 모두 입력해주세요.")
            return
        }

        let displayDate = editInquiry.registrationDate
        if (
            editInquiry.registrationDate &&
            editInquiry.registrationDate.includes("-") &&
            editInquiry.registrationDate.length > 5
        ) {
            const dateObj = new Date(editInquiry.registrationDate)
            displayDate = `${String(dateObj.getMonth() + 1).padStart(2, "0")}-${String(dateObj.getDate()).padStart(2, "0")}`
        }

        const updatedInquiries = inquiries.map((inquiry) =>
            inquiry.id === editInquiry.id
                ? {
                    ...inquiry,
                    customerId: editInquiry.customerId,
                    customerName: editInquiry.customerName,
                    inquiryType: editInquiry.inquiryContent,
                    details: editInquiry.inquiryDetails,
                    memo: editInquiry.memo,
                    manager: editInquiry.manager,
                    registrationDate: displayDate,
                    date: displayDate,
                }
                : inquiry,
        )

        console.log("[v0] Updated inquiries:", updatedInquiries)
        setInquiries(updatedInquiries)
        setShowEditModal(false)

        // Reset edit form
        setEditInquiry({
            id: null,
            customerId: "",
            customerName: "",
            inquiryDetails: "",
            inquiryContent: "",
            manager: "",
            memo: "",
            registrationDate: "",
        })

        alert("수정이 완료되었습니다.")
    }

    const handleStatusChange = (inquiryId, newStatus) => {
        setInquiries(inquiries.map((inquiry) => (inquiry.id === inquiryId ? { ...inquiry, status: newStatus } : inquiry)))
    }

    const filteredInquiries = inquiries.filter((inquiry) => {
        const matchesSearch =
            inquiry.customerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            inquiry.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            inquiry.inquiryType.toLowerCase().includes(searchTerm.toLowerCase()) ||
            inquiry.memo.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesStatus = statusFilter === "all" || inquiry.status === statusFilter
        const matchesType = typeFilter === "all" || inquiry.inquiryType === typeFilter

        return matchesSearch && matchesStatus && matchesType
    })

    return (
        <div className="customer-service-container">
            <h2 className="customer-service-title">고객 서비스</h2>

            <div className="customer-service-header">
                <button className="register-button" onClick={handleRegisterClick}>
                    문의 등록
                </button>
            </div>

            <div className="search-filter-bar">
                <input
                    type="text"
                    className="search-input"
                    placeholder="고객아이디, 문의내용, 메모 검색..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="all">전체 상태</option>
                    <option value="대기">대기</option>
                    <option value="처리중">처리중</option>
                    <option value="완료">완료</option>
                </select>
                <select className="filter-select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                    <option value="all">전체 문의</option>
                    <option value="배송 문의">배송 문의</option>
                    <option value="상품 문의">상품 문의</option>
                    <option value="환불 문의">환불 문의</option>
                    <option value="기타 문의">기타 문의</option>
                </select>
            </div>

            <div className="inquiry-table-wrapper">
                <table className="inquiry-table">
                    <thead>
                    <tr>
                        <th>고객아이디</th>
                        <th>문의내용</th>
                        <th>담당자</th>
                        <th>상태</th>
                        <th>메모</th>
                        <th>등록일</th>
                        <th>상세보기</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredInquiries.map((inquiry) => (
                        <tr key={inquiry.id}>
                            <td>{inquiry.customerId}</td>
                            <td>{inquiry.inquiryType}</td>
                            <td>{inquiry.manager}</td>
                            <td>
                                <select
                                    className="status-select"
                                    value={inquiry.status}
                                    onChange={(e) => handleStatusChange(inquiry.id, e.target.value)}
                                >
                                    <option value="대기">대기</option>
                                    <option value="처리중">처리중</option>
                                    <option value="완료">완료</option>
                                </select>
                            </td>
                            <td>{inquiry.memo}</td>
                            <td>{inquiry.date}</td>
                            <td>
                                <button className="detail-button" onClick={() => handleDetailClick(inquiry)}>
                                    보기
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {showRegisterModal && (
                <div className="modal-overlay" onClick={handleCloseModals}>
                    <div className="modal-content register-modal" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">문의 등록</h2>

                        <div className="form-group">
                            <select
                                className="form-select"
                                value={newInquiry.customerId}
                                onChange={(e) => {
                                    const selectedId = e.target.value
                                    const customerData = {
                                        user001: { name: "박교현" },
                                        user002: { name: "김철수" },
                                        user003: { name: "이영희" },
                                        user004: { name: "정민호" },
                                        user005: { name: "최지우" },
                                    }
                                    setNewInquiry({
                                        ...newInquiry,
                                        customerId: selectedId,
                                        customerName: customerData[selectedId]?.name || "",
                                    })
                                }}
                            >
                                <option value="">고객아이디</option>
                                <option value="user001">user001 (박교현)</option>
                                <option value="user002">user002 (김철수)</option>
                                <option value="user003">user003 (이영희)</option>
                                <option value="user004">user004 (정민호)</option>
                                <option value="user005">user005 (최지우)</option>
                            </select>
                        </div>

                        <div className="form-group">
              <textarea
                  className="form-textarea"
                  placeholder="문의 기록 ( 메모 )"
                  value={newInquiry.inquiryDetails}
                  onChange={(e) => setNewInquiry({ ...newInquiry, inquiryDetails: e.target.value })}
              />
                        </div>

                        <div className="form-group">
                            <select
                                className="form-select"
                                value={newInquiry.inquiryContent}
                                onChange={(e) => setNewInquiry({ ...newInquiry, inquiryContent: e.target.value })}
                            >
                                <option value="">문의 내용 ( 제목 )</option>
                                <option value="배송 문의">배송 문의</option>
                                <option value="상품 문의">상품 문의</option>
                                <option value="환불 문의">환불 문의</option>
                                <option value="기타 문의">기타 문의</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <div className="date-input-wrapper">
                                <input
                                    type="date"
                                    className="form-input"
                                    placeholder="등록일"
                                    value={newInquiry.registrationDate}
                                    onChange={(e) => setNewInquiry({ ...newInquiry, registrationDate: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button className="cancel-button" onClick={handleCloseModals}>
                                Cancel
                            </button>
                            <button className="save-button" onClick={handleSaveInquiry}>
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showDetailModal && selectedInquiry && (
                <div className="modal-overlay" onClick={handleCloseModals}>
                    <div className="modal-content detail-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="detail-header">
                            <h3 className="detail-name">
                                {selectedInquiry.customerId} ({selectedInquiry.customerName})
                            </h3>
                        </div>

                        <div className="detail-body">
                            <div className="detail-row">
                                <span className="detail-label">{selectedInquiry.inquiryType}</span>
                            </div>

                            <div className="detail-row">
                                <span className="detail-label">{selectedInquiry.phone}</span>
                            </div>

                            <div className="detail-row">
                                <span className="detail-label">관리자 - {selectedInquiry.manager}</span>
                            </div>

                            <div className="detail-row">
                                <span className="detail-label">{selectedInquiry.registrationDate}</span>
                            </div>

                            <div className="detail-content">
                                <p>{selectedInquiry.details}</p>
                            </div>

                            <div className="detail-row">
                                <span className="detail-label">{selectedInquiry.memo}</span>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button className="edit-button" onClick={() => handleEditClick(selectedInquiry)}>
                                수정
                            </button>
                            <button className="cancel-button-gray" onClick={handleCloseModals}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showEditModal && (
                <div className="modal-overlay" onClick={handleCloseModals}>
                    <div className="modal-content register-modal" onClick={(e) => e.stopPropagation()}>
                        <h2 className="modal-title">문의 수정</h2>

                        <div className="form-group">
                            <select
                                className="form-select"
                                value={editInquiry.customerId}
                                onChange={(e) => {
                                    const selectedId = e.target.value
                                    const customerData = {
                                        user001: { name: "박교현" },
                                        user002: { name: "김철수" },
                                        user003: { name: "이영희" },
                                        user004: { name: "정민호" },
                                        user005: { name: "최지우" },
                                    }
                                    setEditInquiry({
                                        ...editInquiry,
                                        customerId: selectedId,
                                        customerName: customerData[selectedId]?.name || "",
                                    })
                                }}
                            >
                                <option value="">고객아이디</option>
                                <option value="user001">user001 (박교현)</option>
                                <option value="user002">user002 (김철수)</option>
                                <option value="user003">user003 (이영희)</option>
                                <option value="user004">user004 (정민호)</option>
                                <option value="user005">user005 (최지우)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <select
                                className="form-select"
                                value={editInquiry.inquiryContent}
                                onChange={(e) => setEditInquiry({ ...editInquiry, inquiryContent: e.target.value })}
                            >
                                <option value="">문의 내용 ( 제목 )</option>
                                <option value="배송 문의">배송 문의</option>
                                <option value="상품 문의">상품 문의</option>
                                <option value="환불 문의">환불 문의</option>
                                <option value="기타 문의">기타 문의</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="담당자"
                                value={editInquiry.manager}
                                onChange={(e) => setEditInquiry({ ...editInquiry, manager: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
              <textarea
                  className="form-textarea"
                  placeholder="문의 상세 내용"
                  value={editInquiry.inquiryDetails}
                  onChange={(e) => setEditInquiry({ ...editInquiry, inquiryDetails: e.target.value })}
              />
                        </div>

                        <div className="form-group">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="메모"
                                value={editInquiry.memo}
                                onChange={(e) => setEditInquiry({ ...editInquiry, memo: e.target.value })}
                            />
                        </div>

                        <div className="form-group">
                            <div className="date-input-wrapper">
                                <input
                                    type="date"
                                    className="form-input"
                                    placeholder="등록일"
                                    value={editInquiry.registrationDate}
                                    onChange={(e) => setEditInquiry({ ...editInquiry, registrationDate: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button className="cancel-button" onClick={handleCloseModals}>
                                Cancel
                            </button>
                            <button className="save-button" onClick={handleSaveEdit}>
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CustomerService
