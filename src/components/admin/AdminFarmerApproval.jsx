import React, { useState } from 'react';
import '../../styles/components/admin/AdminFarmerApproval.css'; // 경로 확인!
import ConfirmationModal from '../../components/common/ConfirmationModal.jsx';

const initialData = [
    { id: 1, farmerName: '김농부', email: 'farmer1@example.com', phone: '010-1234-5678', farmName: '햇살 가득 농장', businessNumber: '123-45-67890', businessLicenseImg: 'path/to/img1.png', applicationDate: '2025-10-01', status: 'pending' },
    { id: 2, farmerName: '이농부', email: 'farmer2@example.com', phone: '010-2222-3333', farmName: '푸른 초원 농원', businessNumber: '234-56-78901', businessLicenseImg: 'path/to/img2.png', applicationDate: '2025-10-02', status: 'pending' },
    { id: 3, farmerName: '박농부', email: 'farmer3@example.com', phone: '010-9876-5432', farmName: '맑은 공기 유기농', businessNumber: '345-67-89012', businessLicenseImg: 'path/to/img3.png', applicationDate: '2025-10-03', status: 'approved' },
    { id: 4, farmerName: '최농부', email: 'farmer4@example.com', phone: '010-1111-4444', farmName: '싱싱 채소 농장', businessNumber: '456-78-90123', businessLicenseImg: 'path/to/img4.png', applicationDate: '2025-10-04', status: 'rejected' },
    { id: 5, farmerName: '정농부', email: 'farmer5@example.com', phone: '010-5555-6666', farmName: '행복 과수원', businessNumber: '567-89-01234', businessLicenseImg: 'path/to/img5.png', applicationDate: '2025-10-05', status: 'pending' },
];

const AdminFarmerApproval = () => {
    const [data, setData] = useState(initialData);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [activeTab, setActiveTab] = useState('pending');

    const handleActionClick = (type, item) => {
        setModalType(type);
        setSelectedItem(item);
        setShowModal(true);
    };

    // '확인' 시 상태 업데이트 로직 (기존 코드 유지)
    const handleConfirm = () => {
        if (selectedItem && modalType) {
            setData(data.map(item =>
                item.id === selectedItem.id
                    ? { ...item, status: modalType === 'approve' ? 'approved' : 'rejected' }
                    : item
            ));
            // 상태 변경 후 알림 (선택 사항)
            alert(`농부 ${selectedItem.farmerName}의 상태가 '${modalType === 'approve' ? '승인됨' : '거절됨'}'으로 변경되었습니다.`);
        }
        handleCancel(); // 모달 닫기
    };

    const handleCancel = () => {
        setShowModal(false);
        setSelectedItem(null);
        setModalType('');
    };

    const handleViewBusinessLicense = (url) => {
        alert(`사업자 등록증 보기: ${url}`);
    };

    const filteredData = data.filter(item => {
        if (activeTab === 'all') return true;
        return item.status === activeTab;
    });

    const toggleChip = (tabValue) => {
        setActiveTab(tabValue);
    };

    return (
        <div className="admin-member-list-container">
            <h2 className="admin-member-title">농부 승인 관리</h2>

            <div className="chip-group-container new-chip-layout">
                <div className="chip-group">
                    {['all', 'pending', 'approved', 'rejected'].map((tab) => (
                        <div
                            key={tab}
                            className={`chip ${activeTab === tab ? "selected" : ""}`}
                            onClick={() => toggleChip(tab)}
                        >
                            {tab === 'all' ? '전체' : tab === 'pending' ? '대기중' : tab === 'approved' ? '승인됨' : '거절됨'}
                        </div>
                    ))}
                </div>
            </div>

            <div className="admin-approval-table-wrapper">
                <table className="member-table">
                    <thead>
                    <tr>
                        <th>이름</th>
                        <th>이메일</th>
                        <th>전화번호</th>
                        <th>농장명</th>
                        <th>사업자번호</th>
                        <th>사업자등록증</th>
                        <th>신청일자</th>
                        <th>상태</th>
                        <th>승인</th>
                        <th>거절</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredData.map((item) => (
                        <tr key={item.id}>
                            <td>{item.farmerName}</td>
                            <td>{item.email}</td>
                            <td>{item.phone}</td>
                            <td>{item.farmName}</td>
                            <td>{item.businessNumber}</td>
                            <td>
                                <button className="table-btn view" onClick={() => handleViewBusinessLicense(item.businessLicenseImg)}>
                                    보기
                                </button>
                            </td>
                            <td>{item.applicationDate}</td>
                            <td>
                  <span className={`admin-product-status status-${item.status === 'approved' ? 'approved' : item.status === 'rejected' ? 'rejected' : 'pending'}`}>
                    {item.status === 'approved' ? '승인됨' : item.status === 'rejected' ? '거절됨' : '대기중'}
                  </span>
                            </td>
                            <td>
                                <button
                                    className="table-btn approve"
                                    onClick={() => handleActionClick('approve', item)}
                                    disabled={item.status === 'approved'}
                                >
                                    승인
                                </button>
                            </td>
                            <td>
                                <button
                                    className="table-btn delete"
                                    onClick={() => handleActionClick('reject', item)}
                                    disabled={item.status === 'rejected'}
                                >
                                    거절
                                </button>
                            </td>
                        </tr>
                    ))}
                    {filteredData.length === 0 && (
                        <tr>
                            <td colSpan="10" className="no-data">
                                해당 상태의 농부가 없습니다.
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

            {/* Confirmation Modal */}
            <ConfirmationModal
                show={showModal}
                title={`농부 ${modalType === 'approve' ? '승인' : '거절'}`}
                // 1. 메시지 수정 (농부 이름 제거)
                message={`농부 ${modalType === 'approve' ? '승인' : '거절'} 처리하시겠습니까?`}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
                confirmText={modalType === 'approve' ? '승인' : '거절'}
                cancelText="닫기"
                confirmColor={modalType === 'approve' ? '#2b8a3e' : '#dc3545'}
            />
        </div>
    );
};

export default AdminFarmerApproval;