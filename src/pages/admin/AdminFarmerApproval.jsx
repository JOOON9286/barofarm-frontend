import React, { useState } from 'react';
import '../../styles/pages/admin/AdminFarmerApproval.css';
import ConfirmationModal from '../../components/common/ConfirmationModal.jsx';

// 초기 농부 데이터 (status 필드 추가)
const initialPendingFarmers = [
    {
        id: 1,
        farmName: '햇살 가득 농장',
        farmerName: '김농부',
        businessNumber: '123-45-67890',
        applicationDate: '2025-09-01',
        status: 'pending' // 'pending', 'approved', 'rejected'
    },
    {
        id: 2,
        farmName: '푸른 초원 농원',
        farmerName: '이농부',
        businessNumber: '234-56-78901',
        applicationDate: '2025-09-02',
        status: 'pending'
    },
    {
        id: 3,
        farmName: '맑은 공기 유기농',
        farmerName: '박농부',
        businessNumber: '345-67-89012',
        applicationDate: '2025-09-03',
        status: 'pending'
    },
];

const AdminFarmerApproval = () => {
    const [farmers, setFarmers] = useState(initialPendingFarmers);
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState(''); // 'approve' 또는 'reject'
    const [selectedFarmer, setSelectedFarmer] = useState(null);

    const handleActionClick = (type, farmer) => {
        setModalType(type);
        setSelectedFarmer(farmer);
        setShowModal(true);
    };

    const handleConfirm = () => {
        if (selectedFarmer && modalType) {
            setFarmers(farmers.map(farmer =>
                farmer.id === selectedFarmer.id
                    ? { ...farmer, status: modalType === 'approve' ? 'approved' : 'rejected' }
                    : farmer
            ));
        }
        setShowModal(false);
        setSelectedFarmer(null);
        setModalType('');
    };

    const handleCancel = () => {
        setShowModal(false);
        setSelectedFarmer(null);
        setModalType('');
    };

    return (
        <div className="admin-approval-container">
            <h2 className="admin-approval-title">농부 승인</h2>
            <div className="admin-approval-table-container">
                <table className="admin-approval-table">
                    <thead>
                    <tr>
                        <th className="admin-approval-th">사용자 아이디</th>
                        <th className="admin-approval-th">이름</th>
                        <th className="admin-approval-th">전화번호</th>
                        <th className="admin-approval-th">농부 사업자등록증</th>
                        <th className="admin-approval-th">신청 날짜</th>
                        <th className="admin-approval-th">승인 여부</th>
                        <th className="admin-approval-th">관리</th>
                    </tr>
                    </thead>
                    <tbody>
                    {farmers.map((farmer) => (
                        <tr key={farmer.id}>
                            <td className="admin-approval-td">123@naver.com</td>
                            <td className="admin-approval-td">{farmer.farmerName}</td>
                            <td className="admin-approval-td">010-1234-5678</td>
                            <td className="admin-approval-td">{farmer.businessNumber}</td>
                            <td className="admin-approval-td">{farmer.applicationDate}</td>
                            <td className="admin-approval-td">
                                {farmer.status === 'approved' && (
                                    <span className="approval-status approved">승인됨 </span>
                                )}
                                {farmer.status === 'rejected' && (
                                    <span className="approval-status rejected">거절됨 </span>
                                )}
                                <span className="approval-icon">
                    {farmer.status === 'approved' && ''}
                                    {farmer.status === 'rejected' && ''}
                                    {farmer.status === 'pending' && '...'}
                  </span>
                            </td>


                            <td className="admin-approval-td">
                                {farmer.status === 'pending' && (
                                    <>
                                        <button
                                            className="admin-approval-button approve"
                                            onClick={() => handleActionClick('approve', farmer)}
                                        >
                                            승인
                                        </button>
                                        <button
                                            className="admin-approval-button reject"
                                            onClick={() => handleActionClick('reject', farmer)}
                                        >
                                            반려
                                        </button>
                                    </>
                                )}
                                {farmer.status === 'approved' && (
                                    // 승인된 상태 -> '반려' 버튼 (번복용)
                                    <button
                                        className="admin-approval-button reject"
                                        onClick={() => handleActionClick('reject', farmer)}
                                    >
                                        반려
                                    </button>
                                )}
                                {farmer.status === 'rejected' && (
                                    // 거절된 상태 -> '승인' 버튼 (번복용)
                                    <button
                                        className="admin-approval-button approve"
                                        onClick={() => handleActionClick('approve', farmer)}
                                    >
                                        승인
                                    </button>
                                )}
                            </td>


                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <ConfirmationModal
                show={showModal}
                title={`농부 ${modalType === 'approve' ? '승인' : '거절'}`}
                message={`농부 ${modalType === 'approve' ? '승인' : '거절'} 처리하시겠습니까?\n(${selectedFarmer?.farmerName})`}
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