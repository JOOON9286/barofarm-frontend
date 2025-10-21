"use client"

import { useState } from "react"
import "../../styles/components/admin/CustomerService.css"
import CSRegisterModal from "./CSRegisterModal"
import CSDetailModal from "./CSDetailModal"
import CSEditModal from "./CSEditModal"
import CSAnswerModal from "./CSAnswerModal"

const CustomerService = () => {
    const [showRegisterModal, setShowRegisterModal] = useState(false)
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [showAnswerModal, setShowAnswerModal] = useState(false)
    const [selectedInquiry, setSelectedInquiry] = useState(null)
    const [answerInquiry, setAnswerInquiry] = useState(null)

    const [searchTerm, setSearchTerm] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [typeFilter, setTypeFilter] = useState("all")

    const [inquiries, setInquiries] = useState([
        {
            id: 1,
            customerName: "박교현",
            inquiryType: "배송 문의",
            target: "농부",
            status: "처리중",
            memo: "내일 연락 예정",
            date: "09-21",
            details: "오이 배송 안감",
            registrationDate: "09-12",
            answer: "",
        },
        {
            id: 2,
            customerName: "김철수",
            inquiryType: "상품 문의",
            target: "관리자",
            status: "완료",
            memo: "상품 설명 전달 완료",
            date: "09-20",
            details: "토마토 인증서 확인 요청",
            registrationDate: "09-18",
            answer: "해결되었습니다.",
        },
    ])

    const toggleChip = (value, current, setter) => setter(current === value ? "all" : value)

    const handleRegisterClick = () => setShowRegisterModal(true)
    const handleDetailClick = (inquiry) => {
        setSelectedInquiry(inquiry)
        setShowDetailModal(true)
    }

    const handleEditClick = (inquiry) => {
        setEditInquiry({ ...inquiry })
        setShowDetailModal(false)
        setShowEditModal(true)
    }

    const handleAnswerClick = (inquiry) => {
        setAnswerInquiry(inquiry)
        setShowAnswerModal(true)
    }

    const handleCloseModals = () => {
        setShowRegisterModal(false)
        setShowDetailModal(false)
        setShowEditModal(false)
        setShowAnswerModal(false)
        setSelectedInquiry(null)
    }

    const [newInquiry, setNewInquiry] = useState({
        customerName: "",
        inquiryDetails: "",
        inquiryContent: "",
        registrationDate: "",
    })
    const [editInquiry, setEditInquiry] = useState({})

    const handleSaveInquiry = () => {
        if (!newInquiry.customerName || !newInquiry.inquiryContent) return alert("필수 항목 입력 필요")
        setInquiries([{ id: inquiries.length + 1, target: "관리자", ...newInquiry, answer: "" }, ...inquiries])
        setShowRegisterModal(false)
    }

    const handleSaveEdit = () => {
        setInquiries(inquiries.map((inq) => (inq.id === editInquiry.id ? editInquiry : inq)))
        setShowEditModal(false)
    }

    const handleSaveAnswer = (answerText) => {
        setInquiries(
            inquiries.map((inq) => (inq.id === answerInquiry.id ? { ...inq, status: "완료", answer: answerText } : inq)),
        )
        setShowAnswerModal(false)
    }

    const filteredInquiries = inquiries.filter((inq) => {
        const matchesSearch = inq.customerName.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus = statusFilter === "all" || inq.status === statusFilter
        const matchesType = typeFilter === "all" || inq.inquiryType === typeFilter
        return matchesSearch && matchesStatus && matchesType
    })

    return (
        <div className="admin-member-list-container">
            <h2 className="admin-member-title">고객 서비스</h2>

            <div className="cs-top-bar">
                <button className="cs-register-btn" onClick={handleRegisterClick}>
                    + 문의 등록
                </button>
                <div className="cs-search-box">
                    <input
                        type="text"
                        placeholder="검색 (이름 / 문의유형)"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="chip-group-container new-chip-layout">
                <div className="chip-group">
                    {["all", "대기", "처리중", "완료"].map((status) => (
                        <div
                            key={status}
                            className={`chip ${statusFilter === status ? "selected" : ""}`}
                            onClick={() => toggleChip(status, statusFilter, setStatusFilter)}
                        >
                            {status === "all" ? "전체" : status}
                        </div>
                    ))}
                </div>

                <div className="divider" />

                <div className="chip-group">
                    {["all", "배송 문의", "상품 문의", "환불 문의", "기타 문의"].map((type) => (
                        <div
                            key={type}
                            className={`chip ${typeFilter === type ? "selected" : ""}`}
                            onClick={() => toggleChip(type, typeFilter, setTypeFilter)}
                        >
                            {type === "all" ? "전체 문의" : type}
                        </div>
                    ))}
                </div>
            </div>

            <div className="admin-approval-table-wrapper">
                <table className="member-table">
                    <thead>
                    <tr>
                        <th>번호</th>
                        <th>이름</th>
                        <th>문의내용</th>
                        <th>문의대상</th>
                        <th>상태</th>
                        <th>답변</th>
                        <th>등록일</th>
                        <th>상세보기</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredInquiries.length === 0 ? (
                        <tr>
                            <td colSpan="8" className="no-data">
                                검색 결과가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        filteredInquiries.map((inq, idx) => (
                            <tr key={inq.id}>
                                <td>{idx + 1}</td>
                                <td>{inq.customerName}</td>
                                <td>{inq.inquiryType}</td>
                                <td>{inq.target}</td>
                                <td>
                                    <select
                                        className="cs-status-select"
                                        value={inq.status}
                                        onChange={(e) =>
                                            setInquiries(inquiries.map((f) => (f.id === inq.id ? { ...f, status: e.target.value } : f)))
                                        }
                                    >
                                        <option value="대기">대기</option>
                                        <option value="처리중">처리중</option>
                                        <option value="완료">완료</option>
                                    </select>
                                </td>
                                <td>
                                    {inq.status === "완료" ? (
                                        <span className="cs-answer-done">답변완료</span>
                                    ) : (
                                        <button className="cs-answer-btn" onClick={() => handleAnswerClick(inq)}>
                                            답변하기
                                        </button>
                                    )}
                                </td>
                                <td>{inq.registrationDate}</td>
                                <td>
                                    <button className="cs-view-btn" onClick={() => handleDetailClick(inq)}>
                                        상세보기
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>

            <div className="admin-list-pagination">
                <button>&lt;</button>
                <button className="active">1</button>
                <button>&gt;</button>
            </div>

            {showRegisterModal && (
                <CSRegisterModal
                    newInquiry={newInquiry}
                    setNewInquiry={setNewInquiry}
                    onClose={handleCloseModals}
                    onSave={handleSaveInquiry}
                />
            )}

            {showDetailModal && selectedInquiry && (
                <CSDetailModal inquiry={selectedInquiry} onClose={handleCloseModals} onEdit={handleEditClick} />
            )}

            {showEditModal && (
                <CSEditModal
                    editInquiry={editInquiry}
                    setEditInquiry={setEditInquiry}
                    onClose={handleCloseModals}
                    onSave={handleSaveEdit}
                />
            )}

            {showAnswerModal && answerInquiry && (
                <CSAnswerModal inquiry={answerInquiry} onClose={() => setShowAnswerModal(false)} onSave={handleSaveAnswer} />
            )}
        </div>
    )
}

export default CustomerService
