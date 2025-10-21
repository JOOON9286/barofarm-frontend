import React, { useState } from "react";
import "../../styles/components/admin/AdminFarmerList.css";
import AdminFarmerProductModal from "./AdminFarmerProductModal";
import AdminFarmerSalesModal from "./AdminFarmerSalesModal";
import AdminFarmerBusinessModal from "./AdminFarmerBusinessModal";

const AdminFarmerList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedFarmer, setSelectedFarmer] = useState(null);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isSalesModalOpen, setIsSalesModalOpen] = useState(false);
    const [isBusinessModalOpen, setIsBusinessModalOpen] = useState(false);

    //  농부 + 상품 + 매출 mock 데이터
    const farmers = [
        {
            farmerName: "김농부",
            farmName: "농부농원",
            email: "farmer@naver.com",
            phone: "010-1111-2222",
            address: "경기도 여주",
            businessReg: "사진",
            products: [
                {
                    image: "/images/tomato.jpg",
                    name: "토마토 2kg",
                    category: "채소",
                    price: 20000,
                    stock: 30,
                    status: "판매중",
                    date: "2025-10-18"
                },
                {
                    image: "/images/cabbage.jpg",
                    name: "양배추 5kg",
                    category: "채소",
                    price: 15000,
                    stock: 0,
                    status: "품절",
                    date: "2025-10-10"
                }
            ],
            sales: [
                {
                    date: "2025-10-18",
                    product: "토마토 2kg",
                    qty: 3,
                    total: 60000,
                    status: "배송완료",
                    customer: "이소연"
                },
                {
                    date: "2025-10-19",
                    product: "양배추 5kg",
                    qty: 2,
                    total: 30000,
                    status: "입금완료",
                    customer: "박진우"
                }
            ]
        },
        {
            farmerName: "박농부",
            farmName: "행복팜",
            email: "happyfarm@naver.com",
            phone: "010-2222-3333",
            address: "강원도 원주시",
            businessReg: "사진",
            products: [
                {
                    image: "/images/apple.jpg",
                    name: "사과 3kg",
                    category: "과일",
                    price: 31000,
                    stock: 120,
                    status: "판매중",
                    date: "2025-10-17"
                }
            ],
            sales: [
                {
                    date: "2025-10-16",
                    product: "사과 3kg",
                    qty: 5,
                    total: 155000,
                    status: "배송중",
                    customer: "김다은"
                }
            ]
        },
        {
            farmerName: "이농부",
            farmName: "바로팜 농장",
            email: "barofarm@naver.com",
            phone: "010-4444-5555",
            address: "충청북도",
            businessReg: "사진",
            products: [],
            sales: []
        }
    ];

    //  검색 필터
    const filteredFarmers = farmers.filter(farmer =>
        farmer.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.farmName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 상품 모달 열기
    const openProductModal = (farmer) => {
        setSelectedFarmer(farmer);
        setIsProductModalOpen(true);
    };

    //  상품 모달 닫기
    const closeProductModal = () => {
        setSelectedFarmer(null);
        setIsProductModalOpen(false);
    };

    //  매출 모달 열기
    const openSalesModal = (farmer) => {
        setSelectedFarmer(farmer);
        setIsSalesModalOpen(true);
    };

    //  매출 모달 닫기
    const closeSalesModal = () => {
        setSelectedFarmer(null);
        setIsSalesModalOpen(false);
    };

    // 사업자 등록증 열기
    const openBusinessModal = (farmer) => {
        setSelectedFarmer(farmer);
        setIsBusinessModalOpen(true);
    };

    // 사업자 등록증 닫기
        const closeBusinessModal = () => {
            setSelectedFarmer(null);
            setIsBusinessModalOpen(false);
        };
    return (
        <div className="admin-farmer-list-container">
            <h2 className="admin-farmer-title">농부 목록</h2>

            <div className="search-box-wide">
                <input
                    type="text"
                    placeholder="농부 이름 / 농장 이름 / 이메일 검색"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <table className="farmer-table">
                <thead>
                <tr>
                    <th>농부 이름</th>
                    <th>농장 이름</th>
                    <th>이메일</th>
                    <th>전화번호</th>
                    <th>주소</th>
                    <th>상품 관리</th>
                    <th>매출 내역</th>
                    <th>사업자 등록증</th>
                </tr>
                </thead>
                <tbody>
                {filteredFarmers.length === 0 ? (
                    <tr>
                        <td colSpan="8" className="no-data">검색 결과가 없습니다.</td>
                    </tr>
                ) : (
                    filteredFarmers.map((farmer, index) => (
                        <tr key={index}>
                            <td>{farmer.farmerName}</td>
                            <td>{farmer.farmName}</td>
                            <td>{farmer.email}</td>
                            <td>{farmer.phone}</td>
                            <td>{farmer.address}</td>
                            <td>
                                <button
                                    className="table-btn"
                                    onClick={() => openProductModal(farmer)}
                                >
                                    상품 관리
                                </button>
                            </td>
                            <td>
                                <button
                                    className="table-btn"
                                    onClick={() => openSalesModal(farmer)} // ✅ 매출 모달 연결
                                >
                                    매출 내역
                                </button>
                            </td>
                            <td>
                                <button
                                    className="table-btn"
                                    onClick={() => openBusinessModal(farmer)}
                                >
                                    보기
                                </button>
                            </td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>

            {/*  상품관리 모달 */}
            {isProductModalOpen && selectedFarmer && (
                <AdminFarmerProductModal
                    isOpen={isProductModalOpen}
                    onClose={closeProductModal}
                    farmerName={selectedFarmer.farmerName}
                    products={selectedFarmer.products}
                />
            )}

            {/*  매출내역 모달 */}
            {isSalesModalOpen && selectedFarmer && (
                <AdminFarmerSalesModal
                    isOpen={isSalesModalOpen}
                    onClose={closeSalesModal}
                    farmerName={selectedFarmer.farmerName}
                    sales={selectedFarmer.sales}
                />
            )}

            {/*  사업자등록증 모달 */}
            {isBusinessModalOpen && selectedFarmer && (
                <AdminFarmerBusinessModal
                    isOpen={isBusinessModalOpen}
                    onClose={closeBusinessModal}
                    farmerName={selectedFarmer.farmerName}
                    businessImage="/images/business_sample.jpg"
                />
            )}
        </div>
    );
};

export default AdminFarmerList;