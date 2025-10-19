import React, { useState } from 'react';
import '../../styles/pages/admin/AdminFarmerApproval.css';
import ConfirmationModal from '../../components/common/ConfirmationModal.jsx';

// 1. 데이터를 5개 정도로 조정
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

    const handleConfirm = () => {
        if (selectedItem && modalType) {
            setData(data.map(item =>
                item.id === selectedItem.id
                    ? { ...item, status: modalType === 'approve' ? 'approved' : 'rejected' }
                    : item
            ));
        }
        setShowModal(false);
        setSelectedItem(null);
        setModalType('');
    };

    const handleCancel = () => {
        setShowModal(false);
        setSelectedItem(null);
        setModalType('');
    };

    const handleViewBusinessLicense = (url) => {
        alert(`사업자등록증 보기: ${url}`);
    };

    const filteredData = data.filter(item => {
        if (activeTab === 'all') return true;
        return item.status === activeTab;
    });

    return (
        <div className="admin-approval-container">
            <h2 className="admin-approval-title">농부 승인 관리</h2>

            <div className="admin-approval-tabs">
                <button
                    className={`admin-approval-tab ${activeTab === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveTab('all')}
                >
                    전체
                </button>
                <button
                    className={`admin-approval-tab ${activeTab === 'pending' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pending')}
                >
                    대기중
                </button>
                <button
                    className={`admin-approval-tab ${activeTab === 'approved' ? 'active' : ''}`}
                    onClick={() => setActiveTab('approved')}
                >
                    승인됨
                </button>
                <button
                    className={`admin-approval-tab ${activeTab === 'rejected' ? 'active' : ''}`}
                    onClick={() => setActiveTab('rejected')}
                >
                    거절됨
                </button>
            </div>

            <div className="admin-approval-table-container">
                <table className="admin-approval-table">
                    <thead>
                    <tr>
                        <th className="admin-approval-th">이름</th>
                        <th className="admin-approval-th">이메일</th>
                        <th className="admin-approval-th">전화번호</th>
                        <th className="admin-approval-th">농장명</th>
                        <th className="admin-approval-th">사업자번호</th>
                        <th className="admin-approval-th">사업자등록증</th>
                        <th className="admin-approval-th">신청일자</th>
                        <th className="admin-approval-th">상태</th>
                        <th className="admin-approval-th">승인</th>
                        <th className="admin-approval-th">거절</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredData.map((item) => (
                        <tr key={item.id}>
                            <td className="admin-approval-td">{item.farmerName}</td>
                            <td className="admin-approval-td">{item.email}</td>
                            <td className="admin-approval-td">{item.phone}</td>
                            <td className="admin-approval-td">{item.farmName}</td>
                            <td className="admin-approval-td">{item.businessNumber}</td>
                            <td className="admin-approval-td">
                                <button
                                    className="admin-approval-view-button"
                                    onClick={() => handleViewBusinessLicense(item.businessLicenseImg)}
                                >
                                    보기
                                </button>
                            </td>
                            <td className="admin-approval-td">{item.applicationDate}</td>
                            <td className="admin-approval-td">
                                {item.status === 'approved' && (
                                    <span className="approval-status approved">승인됨</span>
                                )}
                                {item.status === 'rejected' && (
                                    <span className="approval-status rejected">거절됨</span>
                                )}
                                {item.status === 'pending' && (
                                    <span className="approval-status pending">대기중</span>
                                )}
                            </td>

                            <td className="admin-approval-td">
                                <button
                                    className="admin-approval-button approve"
                                    onClick={() => handleActionClick('approve', item)}
                                    disabled={item.status === 'approved'}
                                >
                                    승인
                                </button>
                            </td>
                            <td className="admin-approval-td">
                                <button
                                    className="admin-approval-button reject"
                                    onClick={() => handleActionClick('reject', item)}
                                    disabled={item.status === 'rejected'}
                                >
                                    거절
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <ConfirmationModal
                show={showModal}
                title={`농부 ${modalType === 'approve' ? '승인' : '거절'}`}
                message={`농부 ${modalType === 'approve' ? '승인' : '거절'} 처리하시겠습니까?\n(${selectedItem?.farmerName})`}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
                confirmText={modalType === 'approve' ? '승인' : '거절'}
                cancelText="닫기"
                confirmColor={modalType === 'approve' ? '#28a745' : '#dc3545'}
            />
        </div>
    );
};

export default AdminFarmerApproval;