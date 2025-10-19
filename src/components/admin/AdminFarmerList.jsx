import React, { useState } from "react";
import "../../styles/components/admin/AdminFarmerList.css";

const AdminFarmerList = () => {
    const [searchQuery, setSearchQuery] = useState("");

    const farmers = [
        {
            farmerName: "김농부",
            farmName: "농부농원",
            email: "farmer@naver.com",
            phone: "010-1111-2222",
            address: "경기도 여주",
            businessReg: "사진"
        },
        {
            farmerName: "박농부",
            farmName: "행복팜",
            email: "happyfarm@naver.com",
            phone: "010-2222-3333",
            address: "강원도 원주시",
            businessReg: "사진"
        },
        {
            farmerName: "이농부",
            farmName: "바로팜 농장",
            email: "barofarm@naver.com",
            phone: "010-4444-5555",
            address: "충청북도",
            businessReg: "사진"
        }
    ];

    const filteredFarmers = farmers.filter(farmer =>
        farmer.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.farmName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        farmer.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
                            <td><button className="table-btn">상품 관리</button></td>
                            <td><button className="table-btn">매출 내역</button></td>
                            <td><button className="table-btn">보기</button></td>
                        </tr>
                    ))
                )}
                </tbody>
            </table>
        </div>
    );
};

export default AdminFarmerList;