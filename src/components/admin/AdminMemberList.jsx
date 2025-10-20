import React, { useState } from "react";
import "../../styles/components/admin/AdminMemberList.css";
import AdminOrderModal from "./AdminOrderModal";
import AdminFarmCSModal from "./AdminFarmCSModal";

const AdminMemberList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [filterDeletedStatus, setFilterDeletedStatus] = useState("");
    const [filterRoleStatus, setFilterRoleStatus] = useState("");

    const [isOrderModalOpen, setOrderModalOpen] = useState(false);
    const [selectedOrders, setSelectedOrders] = useState([]);

    const [isCSModalOpen, setCSModalOpen] = useState(false);
    const [selectedCSList, setSelectedCSList] = useState([]);

    const toggleChip = (value, current, setter) => {
        setter(current === value ? "" : value);
    };

    const members = [
        { name: "회원", email: "user1@naver.com", phone: "010-1234-5678", address: "서울특별시 강남구 ", role: "회원", isDeleted: false },
        { name: "농부", email: "farmer@naver.com", phone: "010-1111-2222", address: "경기도 여주시 ", role: "농부", isDeleted: false },
        { name: "관리자", email: "admin@naver.com", phone: "010-9999-9999", address: "부산광역시 해운대 ", role: "관리자", isDeleted: true },
    ];

    const csDummyData = [
        { title: "배송이 너무 느려요", type: "farmer", farmerName: "김농부", status: "pending", date: "2025-10-18" },
        { title: "회원탈퇴 하고 싶어요", type: "admin", status: "answered", date: "2025-10-12" },
        { title: "환불 가능한가요?", type: "admin", status: "pending", date: "2025-10-05" },
    ];

    const filteredMembers = members.filter((member) => {
        const matchSearch = member.name.includes(searchQuery) || member.email.includes(searchQuery);
        const matchDeleted = filterDeletedStatus === "" ? true : filterDeletedStatus === "true" ? member.isDeleted : !member.isDeleted;
        const matchRole = filterRoleStatus === "" ? true : member.role === filterRoleStatus;
        return matchSearch && matchDeleted && matchRole;
    });

    return (
        <div className="admin-member-list-container">
            <h2 className="admin-member-title">회원 목록</h2>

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

            <table className="member-table">
                <thead>
                <tr>
                    <th>이름</th>
                    <th>이메일</th>
                    <th>전화번호</th>
                    <th>주소</th>
                    <th>주문 내역</th>
                    <th>문의 내역</th>
                    <th>회원 타입</th>
                    <th>회원 상태</th>
                </tr>
                </thead>
                <tbody>
                {filteredMembers.length === 0 ? (
                    <tr>
                        <td colSpan="8" className="no-data">검색 결과가 없습니다.</td>
                    </tr>
                ) : (
                    filteredMembers.map((member, index) => (
                        <tr key={index}>
                            <td>{member.name}</td>
                            <td>{member.email}</td>
                            <td>{member.phone}</td>
                            <td>{member.address}</td>

                            <td>
                                <button
                                    className="table-btn"
                                    onClick={() => {
                                        setSelectedOrders([
                                            { date: "2024-06-01 14:22", farmerName: "김농부", farmName: "김농원", product: "토마토 2kg", qty: "1박스", price: 20000, status: "배송중" },
                                            { date: "2024-05-20 09:10", farmerName: "박농부", farmName: "바로팜", product: "계란 30구", qty: "2", price: 15000, status: "배송완료" }
                                        ]);
                                        setOrderModalOpen(true);
                                    }}
                                >
                                    주문 내역 보기
                                </button>
                            </td>

                            <td>
                                <button
                                    className="table-btn"
                                    onClick={() => {
                                        setSelectedCSList(csDummyData);
                                        setCSModalOpen(true);
                                    }}
                                >
                                    문의 내역 보기
                                </button>
                            </td>

                            <td>{member.role}</td>
                            <td>{member.isDeleted ? "탈퇴" : "정상"}</td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>

            <AdminOrderModal
                isOpen={isOrderModalOpen}
                onClose={() => setOrderModalOpen(false)}
                orders={selectedOrders}
            />

            <AdminFarmCSModal
                isOpen={isCSModalOpen}
                onClose={() => setCSModalOpen(false)}
                csList={selectedCSList}
            />
        </div>
    );
};

export default AdminMemberList;