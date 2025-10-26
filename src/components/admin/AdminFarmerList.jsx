import React, { useState } from "react";
// [수정] CSS 파일 경로 확인 (AdminFarmerList.css 사용)
import "../../styles/components/admin/AdminFarmerList.css";
import AdminFarmerDetailModal from "./AdminFarmerDetailModal"; // 새로 만들 농부 전용 모달

// [수정] csHistory에 content 필드 추가
const initialFarmers = [
    {
        id: 1,
        farmerName: "김농부",
        farmName: "늘푸른 농원",
        email: "farmer@naver.com",
        phone: "010-1111-2222",
        address: "경기도 여주시",
        role: "FARMER",
        isDeleted: false,
        joinDate: "2025-04-10",
        adminMemo: "우수 농가. 배송 빠름. 늘푸른 농원.",
        products: [
            { id: "p1", name: "유기농 상추 1kg", category: "채소", price: 7900, stock: 150, date: "2025-10-18", status: "판매중" },
            { id: "p2", name: "대저 짭짤이 토마토 2kg", category: "과일", price: 28000, stock: 0, date: "2025-10-10", status: "품절" },
        ],
        salesHistory: [
            { id: "s1", date: "2025-10-24", items: "유기농 상추 1kg 외 1개", total: 35900, status: "배송완료", customer: "이소연" },
            { id: "s2", date: "2025-10-22", items: "대저 짭짤이 토마토 2kg", total: 28000, status: "입금완료", customer: "박진우" },
        ],
        payoutsHistory: [
            { id: "pay1", date: "2025-10-05", amount: 450000, status: "정산완료", method: "은행 송금" },
            { id: "pay2", date: "2025-11-05", amount: 620000, status: "정산대기", method: "은행 송금" },
        ],
        businessInfo: {
            businessNumber: "123-45-67890",
            ownerName: "김농부",
            businessType: "농업, 소매업",
            businessAddress: "경기도 여주시 가남읍...",
            licenseImg: "https://via.placeholder.com/400x250/eee/ccc?text=Business+License"
        },
        csHistory: [
            {
                id: "c1",
                title: "판매자 정산 문의",
                type: "payment",
                status: "answered",
                date: "2025-10-01",
                inquiryContent: "10월 정산 금액이 이상한 것 같습니다. 확인 부탁드립니다.",
                answerContent: "안녕하세요, 김농부님. 확인 결과 정상적으로 지급된 것으로 확인됩니다. 세부 내역은 이메일로 보내드렸으니 확인 부탁드립니다."
            },
            {
                id: "c3",
                title: "상품 등록 오류 문의",
                type: "product",
                status: "pending",
                date: "2025-10-26",
                inquiryContent: "새 상품 등록하는데 자꾸 오류가 납니다. 어떻게 해야 하나요?",
                answerContent: null
            }
        ]
    },
    // ... (다른 농부 데이터에도 csHistory 수정) ...
    {
        id: 3,
        farmerName: "이농부",
        farmName: "바른팜 농장",
        email: "barofarm@naver.com",
        phone: "010-4444-5555",
        address: "충청북도",
        role: "FARMER",
        isDeleted: true, // 탈퇴한 농부
        joinDate: "2025-01-20",
        adminMemo: "계약 만료로 탈퇴 처리.",
        products: [],
        salesHistory: [],
        payoutsHistory: [],
        businessInfo: {
            businessNumber: "444-55-66666",
            ownerName: "이농부",
            businessType: "농업",
            businessAddress: "충청북도 ...",
            licenseImg: "https://via.placeholder.com/400x250/eee/ccc?text=Business+License"
        },
        csHistory: [
            {
                id: "c2",
                title: "사이트 탈퇴 문의",
                type: "admin",
                status: "answered",
                date: "2025-09-10",
                inquiryContent: "개인 사정으로 더 이상 판매 활동이 어려워 탈퇴 신청합니다.",
                answerContent: "안녕하세요, 이농부님. 탈퇴 처리 완료되었습니다. 그동안 이용해주셔서 감사합니다."
            }
        ]
    }
];

// 컴포넌트 이름은 AdminFarmerList 유지
const AdminFarmerList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [farmers, setFarmers] = useState(initialFarmers);
    const [isDetailModalOpen, setDetailModalOpen] = useState(false);
    const [selectedFarmer, setSelectedFarmer] = useState(null);

    // 농부 목록 필터링 (메인 검색창)
    const filteredFarmers = farmers.filter((farmer) => {
        const lowerQuery = searchQuery.toLowerCase();
        return (
            farmer.farmerName.toLowerCase().includes(lowerQuery) ||
            farmer.farmName.toLowerCase().includes(lowerQuery) ||
            farmer.email.toLowerCase().includes(lowerQuery)
        );
    });

    // 행 클릭 시 모달 열기
    const handleRowClick = (farmer) => {
        setSelectedFarmer(farmer);
        setDetailModalOpen(true);
    };

    // 수정 버튼 클릭 시 모달 열기
    const handleEditClick = (farmer, e) => {
        e.stopPropagation(); // tr의 onClick 방지
        setSelectedFarmer(farmer);
        setDetailModalOpen(true);
    };

    // 탈퇴 버튼 클릭
    const handleDeleteClick = (farmer, e) => {
        e.stopPropagation();
        if (window.confirm(`${farmer.farmName} (${farmer.farmerName}) 농부를 정말로 '탈퇴' 처리하시겠습니까?`)) {
            setFarmers(farmers.map(f =>
                f.id === farmer.id ? { ...f, isDeleted: true } : f
            ));
        }
    };

    // 모달에서 '저장' 시 (정보 업데이트)
    const handleUpdateFarmer = (updatedFarmer) => {
        setFarmers(farmers.map(f =>
            f.id === updatedFarmer.id ? updatedFarmer : f
        ));
        // 모달이 열려있는 동안 selectedFarmer도 업데이트
        if (selectedFarmer && selectedFarmer.id === updatedFarmer.id) {
            setSelectedFarmer(updatedFarmer);
        }
    };

    return (
        // 클래스 이름 유지 (admin-farmer-list-container)
        <div className="admin-farmer-list-container">
            <h2 className="admin-farmer-title">농부 목록</h2>

            {/* --- 검색창 (기존 search-box-wide 사용) --- */}
            <div className="search-box-wide">
                <input
                    type="text"
                    placeholder="농부 이름 / 농장 이름 / 이메일 검색"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* --- 농부 목록 테이블 (기존 farmer-table 및 스타일 사용) --- */}
            <div className="admin-approval-table-wrapper"> {/* 흰색 박스 래퍼 추가 */}
                <table className="farmer-table"> {/* 기존 farmer-table 클래스 사용 */}
                    <thead>
                    <tr>
                        <th>농부 이름</th>
                        <th>농장 이름</th>
                        <th>전화번호</th>
                        <th>이메일</th>
                        <th>주소</th>
                        <th>상태</th>
                        <th>관리</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredFarmers.length === 0 ? (
                        <tr>
                            <td colSpan="7" className="no-data">검색 결과가 없습니다.</td>
                        </tr>
                    ) : (
                        filteredFarmers.map((farmer) => (
                            // 행 클릭 가능하도록 클래스 추가
                            <tr key={farmer.id} onClick={() => handleRowClick(farmer)} className="member-table-row">
                                <td>{farmer.farmerName}</td>
                                <td>{farmer.farmName}</td>
                                <td>{farmer.phone}</td>
                                <td>{farmer.email}</td>
                                <td>{farmer.address}</td>
                                <td>{farmer.isDeleted ? '탈퇴' : '정상'}</td>
                                <td>
                                    <button
                                        className="table-btn" // 기존 table-btn 사용
                                        onClick={(e) => handleEditClick(farmer, e)}
                                    >
                                        수정
                                    </button>
                                    <button
                                        className="table-btn delete" // delete 클래스 추가
                                        onClick={(e) => handleDeleteClick(farmer, e)}
                                        disabled={farmer.isDeleted}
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

            {/* --- 상세 정보 및 수정 모달 --- */}
            {selectedFarmer && (
                <AdminFarmerDetailModal
                    isOpen={isDetailModalOpen}
                    onClose={() => {
                        setDetailModalOpen(false);
                        setSelectedFarmer(null);
                    }}
                    farmer={selectedFarmer}
                    onUpdate={handleUpdateFarmer}
                />
            )}
        </div>
    );
};

export default AdminFarmerList; // 컴포넌트 이름 유지