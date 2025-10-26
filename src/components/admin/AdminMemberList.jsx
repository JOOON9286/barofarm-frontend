import React, { useState } from "react";
import "../../styles/components/admin/AdminMemberList.css";
import AdminMemberDetailModal from "./AdminMemberDetailModal";

// [수정] csHistory에 content 필드 추가
const initialMembers = [
    {
        id: 1,
        name: "김준",
        email: "hi@naver.com",
        phone: "010-9286-7967",
        address: "[01431] 서울 도봉구 해등로 195 104동 1503호",
        joinDate: "2025-05-21",
        role: "USER",
        isDeleted: false,
        adminMemo: "VIP 고객. 주문량 많음. 2025-10-26 확인.",
        shippingAddresses: [
            { id: 1, label: "기본 배송지", recipient: "김준", address: "[01431] 서울 도봉구 해등로 195 (병문동, 상익셰리파아파트) 104동 1503호", phone: "010-1234-5678", request: "김장 ㄱㄱ" },
            { id: 2, label: "회사", recipient: "김준", address: "[06234] 서울 강남구 테헤란로 123 (역삼동)", phone: "010-9876-5432", request: "경비실에 맡겨주세요." }
        ],
        orders: [
            { id: 1001, date: "2025. 6. 10.", items: "친환경 쫄대파 외 2개", total: 56610, status: "결제 완료" },
            { id: 1002, date: "2025. 6. 12.", items: "유기농 마늘 외 1개", total: 32526, status: "배송 완료" }
        ],
        wishlist: [
            { id: 2001, name: "친환경 쫄대파", image: "https://via.placeholder.com/100/A9D8B8/000?text=Produce", producer: "생산자 이연복 농부", origin: "강원도 영구", price: 3990 },
            { id: 2002, name: "GAP 인증 사과 3kg", image: "https://via.placeholder.com/100/F4B3B3/000?text=Apple", producer: "청송 김사과 농부", origin: "경북 청송", price: 31000 }
        ],
        b2bHistory: [
            { id: 4001, date: "2025. 7. 01.", title: "맛있는 레스토랑 대량 구매 신청", status: "승인" }
        ],
        csHistory: [
            {
                id: 3001,
                title: "회원탈퇴 하고 싶어요",
                type: "admin",
                status: "answered", // 답변 완료
                date: "2025-10-12",
                inquiryContent: "개인 사정으로 회원 탈퇴를 진행하고 싶습니다. 방법을 알려주세요.",
                answerContent: "안녕하세요, 고객님. 마이페이지 > 계정 설정 메뉴에서 회원 탈퇴를 진행하실 수 있습니다. 이용해주셔서 감사합니다."
            },
            {
                id: 3006,
                title: "배송 언제 시작되나요?",
                type: "delivery",
                status: "pending", // 답변 대기
                date: "2025-10-25",
                inquiryContent: "어제 주문한 쫄대파 아직 배송 시작 전인데 언제쯤 출발하나요?",
                answerContent: null // 아직 답변 없음
            }
        ]
    },
    // ... (다른 회원 데이터에도 csHistory 수정) ...
    {
        id: 4,
        name: "이회원",
        email: "user2@gmail.com",
        phone: "010-3333-4444",
        address: "인천광역시 연수구",
        role: "USER",
        isDeleted: true,
        joinDate: "2025-08-15",
        adminMemo: "블랙리스트 (환불 요청 5회). 2025-10-20 탈퇴 처리됨.",
        shippingAddresses: [
            { id: 3, label: "자취방", recipient: "이회원", address: "[21999] 인천광역시 연수구 컨벤시아대로 123", phone: "010-3333-4444", request: "" }
        ],
        orders: [
            { id: 1003, date: "2025. 8. 20.", items: "무농약 블루베리 500g", total: 25000, status: "배송 완료" }
        ],
        wishlist: [],
        b2bHistory: [],
        csHistory: [
            {
                id: 3004,
                title: "배송이 너무 늦어요",
                type: "delivery",
                status: "answered",
                date: "2025-08-21",
                inquiryContent: "주문한지 3일이나 됐는데 아직도 안 오네요. 확인 좀 해주세요.",
                answerContent: "고객님, 죄송합니다. 주문하신 상품은 금일 출고되어 내일 도착 예정입니다. 불편을 드려 죄송합니다."
            },
            {
                id: 3005,
                title: "환불해주세요",
                type: "refund",
                status: "answered",
                date: "2025-08-22",
                inquiryContent: "상품 상태가 너무 안 좋아요. 환불 신청합니다.",
                answerContent: "네, 고객님. 환불 처리 도와드렸습니다. 자세한 내용은 환불 정책을 참고해주세요."
            }
        ]
    },
    // ... (나머지 회원 데이터 생략) ...
];


const AdminMemberList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [filterDeletedStatus, setFilterDeletedStatus] = useState("");
    const [filterRoleStatus, setFilterRoleStatus] = useState("");

    const [members, setMembers] = useState(initialMembers);
    const [isDetailModalOpen, setDetailModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);

    const toggleChip = (value, current, setter) => {
        setter(current === value ? "" : value);
    };

    const filteredMembers = members.filter((member) => {
        const matchSearch = member.name.includes(searchQuery) || member.email.includes(searchQuery);
        const matchDeleted = filterDeletedStatus === "" ? true : filterDeletedStatus === "true" ? member.isDeleted : !member.isDeleted;
        const matchRole = filterRoleStatus === "" ? true : member.role === filterRoleStatus;
        return matchSearch && matchDeleted && matchRole;
    });

    const handleRowClick = (member) => {
        setSelectedMember(member);
        setDetailModalOpen(true);
    };

    const handleEditClick = (member, e) => {
        e.stopPropagation();
        setSelectedMember(member);
        setDetailModalOpen(true);
    };

    const handleDeleteClick = (member, e) => {
        e.stopPropagation();
        if (window.confirm(`${member.name} 회원을 정말로 '탈퇴' 처리하시겠습니까? (데이터가 삭제되지 않습니다.)`)) {
            setMembers(members.map(m =>
                m.id === member.id ? { ...m, isDeleted: true } : m
            ));
        }
    };

    // [수정] 모달 데이터 업데이트 로직 강화
    const handleUpdateMember = (updatedMember) => {
        setMembers(members.map(m =>
            m.id === updatedMember.id ? updatedMember : m
        ));
        // 모달이 열려있는 동안 selectedMember도 업데이트하여 즉시 반영
        if (selectedMember && selectedMember.id === updatedMember.id) {
            setSelectedMember(updatedMember);
        }
    };

    return (
        <div className="admin-member-list-container">
            <h2 className="admin-member-title">회원 목록</h2>

            {/* --- 검색창 및 필터 --- */}
            <div className="search-box-wide">
                <input
                    type="text"
                    placeholder="검색어 입력 (이름 또는 이메일)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="chip-group-container new-chip-layout">
                <div className="chip-group">
                    {["false", "true"].map((val) => (
                        <div
                            key={val}
                            className={`chip ${filterDeletedStatus === val ? "selected" : ""}`}
                            onClick={() => toggleChip(val, filterDeletedStatus, setFilterDeletedStatus)}
                        >
                            {val === "false" ? "정상 회원" : "탈퇴 회원"}
                        </div>
                    ))}
                </div>
                <div className="divider" />
                <div className="chip-group">
                    {["ADMIN", "USER", "FARMER"].map((role) => (
                        <div
                            key={role}
                            className={`chip ${filterRoleStatus === role ? "selected" : ""}`}
                            onClick={() => toggleChip(role, filterRoleStatus, setFilterRoleStatus)}
                        >
                            {role === "ADMIN" ? "관리자" : role === "USER" ? "일반회원" : "농부"}
                        </div>
                    ))}
                </div>
            </div>
            {/* --- 검색창 및 필터 끝 --- */}

            <div className="admin-approval-table-wrapper">
                <table className="member-table">
                    <thead>
                    <tr>
                        <th>이름</th>
                        <th>전화번호</th>
                        <th>이메일</th>
                        <th>(기본) 주소</th>
                        <th>회원 타입</th>
                        <th>회원 상태</th>
                        <th>관리</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredMembers.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="no-data">검색 결과가 없습니다.</td>
                        </tr>
                    ) : (
                        filteredMembers.map((member) => (
                            <tr key={member.id} onClick={() => handleRowClick(member)} className="member-table-row">
                                <td>{member.name}</td>
                                <td>{member.phone}</td>
                                <td>{member.email}</td>
                                <td>{member.address}</td>
                                <td>
                                    {member.role === "ADMIN" ? "관리자" :
                                        member.role === "USER" ? "일반회원" : "농부"}
                                </td>
                                <td>{member.isDeleted ? "탈퇴" : "정상"}</td>
                                <td>
                                    <button
                                        className="table-btn"
                                        onClick={(e) => handleEditClick(member, e)}
                                    >
                                        수정
                                    </button>
                                    <button
                                        className="table-btn delete"
                                        onClick={(e) => handleDeleteClick(member, e)}
                                        disabled={member.isDeleted}
                                    >
                                        탈퇴
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>

            {/* 상세 정보 및 수정 모달 */}
            {selectedMember && (
                <AdminMemberDetailModal
                    isOpen={isDetailModalOpen}
                    onClose={() => {
                        setDetailModalOpen(false);
                        setSelectedMember(null);
                    }}
                    member={selectedMember}
                    onUpdate={handleUpdateMember}
                />
            )}
        </div>
    );
};

export default AdminMemberList;