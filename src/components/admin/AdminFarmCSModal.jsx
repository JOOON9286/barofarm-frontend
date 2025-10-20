import React, { useState } from "react";
import "../../styles/components/admin/AdminFarmCSModal.css";
import CSAnswerModal from "../../components/admin/CSAnswerModal";
import CSDetailModal from "../../components/admin/CSDetailModal";

const AdminFarmCSModal = ({ isOpen, onClose, csList }) => {
    const [activeTab, setActiveTab] = useState("all");
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedInquiry, setSelectedInquiry] = useState(null);
    const [showAnswerModal, setShowAnswerModal] = useState(false);
    const [answerInquiry, setAnswerInquiry] = useState(null);

    if (!isOpen) return null;

    const filterData = () => {
        switch (activeTab) {
            case "admin": return csList.filter(cs => cs.type === "admin");
            case "farmer": return csList.filter(cs => cs.type === "farmer");
            case "pending": return csList.filter(cs => cs.status === "pending");
            case "answered": return csList.filter(cs => cs.status === "answered");
            default: return csList;
        }
    };

    const filteredList = filterData();

    const mapToDetailFormat = (cs) => ({
        customerName: cs.farmerName || "회원",
        inquiryType: cs.type === "admin" ? "관리자 문의" : "농부 문의",
        phone: "-",
        registrationDate: cs.date,
        details: cs.title,
        memo: ""
    });

    return (
        <div className="afcs-overlay" onClick={onClose}>
            <div className="afcs-container" onClick={(e) => e.stopPropagation()}>
                <h3 className="afcs-title">문의 내역</h3>

                <div className="afcs-chip-group">
                    {["all", "admin", "farmer", "pending", "answered"].map(tab => (
                        <div
                            key={tab}
                            className={`afcs-chip ${activeTab === tab ? "selected" : ""}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab === "all" ? "전체" :
                                tab === "admin" ? "관리자 문의" :
                                    tab === "farmer" ? "농부 문의" :
                                        tab === "pending" ? "답변대기" : "답변완료"}
                        </div>
                    ))}
                </div>

                <table className="afcs-table">
                    <thead>
                    <tr>
                        <th>제목</th>
                        <th>문의유형</th>
                        <th>상태</th>
                        <th>농부</th>
                        <th>작성일</th>
                        <th>문의 보기</th>
                        <th>답변</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredList.length === 0 ? (
                        <tr><td colSpan="7" className="afcs-no-data">문의 내역이 없습니다.</td></tr>
                    ) : filteredList.map((cs, index) => (
                        <tr key={index}>
                            <td>{cs.title}</td>
                            <td>{cs.type === "admin" ? "관리자 문의" : "농부 문의"}</td>
                            <td>
                                    <span className={`afcs-badge ${cs.status}`}>
                                        {cs.status === "pending" ? "답변대기" : "답변완료"}
                                    </span>
                            </td>
                            <td>{cs.type === "farmer" ? cs.farmerName : "-"}</td>
                            <td>{cs.date}</td>
                            <td>
                                <button className="afcs-btn"
                                        onClick={() => { setSelectedInquiry(mapToDetailFormat(cs)); setShowDetailModal(true); }}>
                                    보기
                                </button>
                            </td>
                            <td>
                                {cs.status === "answered" ? (
                                    <span className="afcs-answered">완료</span>
                                ) : (
                                    <button className="afcs-btn"
                                            onClick={() => { setAnswerInquiry(cs); setShowAnswerModal(true); }}>
                                        답변
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                <div className="afcs-footer">
                    <button className="afcs-close-btn" onClick={onClose}>닫기</button>
                </div>
            </div>

            {/* 문의 상세 */}
            {showDetailModal && selectedInquiry && (
                <CSDetailModal
                    inquiry={selectedInquiry}
                    onClose={() => setShowDetailModal(false)}
                    onEdit={() => console.log("수정 버튼")}
                />
            )}

            {/* 답변하기 */}
            {showAnswerModal && answerInquiry && (
                <CSAnswerModal
                    inquiry={mapToDetailFormat(answerInquiry)}
                    onClose={() => setShowAnswerModal(false)}
                    onSave={(text) => console.log("저장됨", text)}
                />
            )}
        </div>
    );
};

export default AdminFarmCSModal;