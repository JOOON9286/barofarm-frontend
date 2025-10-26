import React, { useState, useEffect } from 'react';
import '../../styles/components/admin/AdminMemberDetailModal.css';

// 탭 정의 (기본 탭)
const allTabs = [
    { id: 'info', label: '기본 정보', roles: ['USER', 'FARMER', 'ADMIN'] },
    { id: 'orders', label: '주문 내역', roles: ['USER'] },
    { id: 'addresses', label: '배송지 목록', roles: ['USER'] },
    { id: 'wishlist', label: '찜한 상품', roles: ['USER'] },
    { id: 'b2b', label: 'B2B 신청 내역', roles: ['USER', 'FARMER'] },
    { id: 'cs', label: '1:1 문의 내역', roles: ['USER', 'FARMER', 'ADMIN'] },
    { id: 'memo', label: '관리자 메모', roles: ['USER', 'FARMER', 'ADMIN'] }
];

// 검색 결과 탭 정의
const searchTab = { id: 'search', label: '검색 결과', roles: ['USER', 'FARMER', 'ADMIN'] };

// --- 헬퍼 함수들 ---

const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
        const date = new Date(dateString);
        return `${date.getFullYear()}. ${date.getMonth() + 1}. ${date.getDate()}.`;
    } catch (e) {
        return dateString;
    }
};

const formatRole = (role) => {
    if (role === 'ADMIN') return '관리자';
    if (role === 'FARMER') return '농부';
    return '일반회원';
};

const formatStatus = (isDeleted) => {
    return isDeleted ? '탈퇴' : '정상';
};

const formatB2BStatus = (status) => {
    if (status === '승인') return 'status-approved';
    if (status === '대기중') return 'status-pending';
    return 'status-rejected';
};

const formatCSStatus = (status) => {
    if (status === 'answered') return 'cs-status-answered';
    return 'cs-status-pending';
};

// --- 검색 결과 렌더링 헬퍼 함수들 ---

const renderOrderList = (orders, noDataMsg) => {
    if (orders.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return orders.map(order => (
        <div key={order.id} className="modal-list-item">
            <span>{order.date}</span>
            <span>{order.items}</span>
            <strong>{order.total.toLocaleString()}원</strong>
            <span>{order.status}</span>
        </div>
    ));
};

const renderAddressList = (addresses, noDataMsg, editingAddressId, currentEditingAddress, handleAddressChange, onEditClick, onSaveEdit, onCancelEdit) => {
    if (addresses.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;

    return addresses.map(addr => {
        const isEditing = editingAddressId === addr.id;
        return (
            <div key={addr.id} className={`modal-list-item address ${isEditing ? 'editing' : ''}`}>
                {isEditing ? (
                    // 수정 모드
                    <div className="address-edit-form">
                        <input type="text" name="label" placeholder="배송지 별칭" value={currentEditingAddress.label} onChange={handleAddressChange} />
                        <input type="text" name="recipient" placeholder="받는 사람" value={currentEditingAddress.recipient} onChange={handleAddressChange} />
                        <input type="text" name="address" placeholder="주소" value={currentEditingAddress.address} onChange={handleAddressChange} />
                        <input type="text" name="phone" placeholder="연락처" value={currentEditingAddress.phone} onChange={handleAddressChange} />
                        <input type="text" name="request" placeholder="배송 요청사항" value={currentEditingAddress.request} onChange={handleAddressChange} />
                        <div className="address-edit-buttons">
                            <button onClick={() => onSaveEdit(addr.id)}>저장</button>
                            <button onClick={onCancelEdit}>취소</button>
                        </div>
                    </div>
                ) : (
                    // 보기 모드
                    <>
                        <div>
                            <strong className="address-label">[{addr.label}] {addr.recipient}</strong>
                            <span className="address-full">{addr.address}</span>
                            <span>{addr.phone}</span>
                            {addr.request && <span>요청: {addr.request}</span>}
                        </div>
                        <button className="address-edit-btn" onClick={() => onEditClick(addr)}>수정</button>
                    </>
                )}
            </div>
        );
    });
};

const renderWishlist = (wishlist, noDataMsg) => {
    if (wishlist.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return wishlist.map(item => (
        <div key={item.id} className="modal-list-item wishlist">
            <img src={item.image} alt={item.name} className="wishlist-img" />
            <div className="wishlist-info">
                <span>{item.name} ({item.origin})</span>
                <span>{item.producer}</span>
            </div>
            <strong>{item.price.toLocaleString()}원</strong>
        </div>
    ));
};

const renderB2BList = (b2bHistory, noDataMsg) => {
    if (b2bHistory.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return b2bHistory.map(b2b => (
        <div key={b2b.id} className="modal-list-item b2b">
            <span>{b2b.date}</span>
            <span>{b2b.title}</span>
            <span className={`modal-status-badge ${formatB2BStatus(b2b.status)}`}>
                {b2b.status}
            </span>
        </div>
    ));
};

const renderCSList = (csHistory, noDataMsg, expandedCsId, onToggleExpand, currentAnswer, onAnswerChange, onSaveAnswer) => {
    if (csHistory.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return csHistory.map(cs => {
        const isExpanded = expandedCsId === cs.id;
        const isAnswered = cs.status === 'answered';
        return (
            <div key={cs.id} className="modal-list-item cs expandable">
                <div className="cs-summary" onClick={() => onToggleExpand(cs.id)}>
                    <span>{cs.date}</span>
                    <span>[{cs.type}] {cs.title}</span>
                    <span className={formatCSStatus(cs.status)}>
                        {isAnswered ? '답변완료' : '대기중'} {isExpanded ? '▲' : '▼'}
                    </span>
                </div>
                {isExpanded && (
                    <div className="cs-detail">
                        <div className="cs-content">
                            <strong>문의 내용:</strong>
                            <p>{cs.inquiryContent || '(내용 없음)'}</p>
                        </div>
                        <div className="cs-content">
                            <strong>답변 내용:</strong>
                            {isAnswered ? (
                                <p>{cs.answerContent || '(답변 없음)'}</p>
                            ) : (
                                <>
                                    <textarea
                                        rows="5"
                                        placeholder="답변을 입력하세요..."
                                        value={currentAnswer}
                                        onChange={onAnswerChange}
                                    />
                                    <button
                                        className="cs-save-btn"
                                        onClick={() => onSaveAnswer(cs.id)}
                                        disabled={!currentAnswer.trim()}
                                    >
                                        답변 저장
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        );
    });
};

const renderInfoList = (infoMatches, noDataMsg) => {
    if (infoMatches.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return infoMatches.map(match => (
        <div key={match.label} className="modal-list-item info">
            <span className="info-match-label">{match.label}</span>
            <span>{match.value}</span>
        </div>
    ));
};

const renderMemoResult = (memo, noDataMsg, query) => {
    if (!memo) return <p className="modal-no-data small">{noDataMsg}</p>;
    const parts = memo.split(new RegExp(`(${query})`, 'gi'));
    return (
        <p className="memo-search-result">
            ...
            {parts.map((part, i) =>
                part.toLowerCase() === query.toLowerCase() ? (
                    <mark key={i}>{part}</mark>
                ) : (
                    <span key={i}>{part}</span>
                )
            )}
            ...
        </p>
    );
};


// --- 메인 컴포넌트 ---
const AdminMemberDetailModal = ({ isOpen, onClose, member, onUpdate }) => {
    const [activeTab, setActiveTab] = useState('info');
    const [editedMember, setEditedMember] = useState(member);
    const [searchQuery, setSearchQuery] = useState('');

    // CS 확장/답변 State
    const [expandedCsId, setExpandedCsId] = useState(null);
    const [currentAnswer, setCurrentAnswer] = useState('');

    // 배송지 수정 State
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [currentEditingAddress, setCurrentEditingAddress] = useState(null);

    const baseTabs = allTabs.filter(tab => tab.roles.includes(member.role));
    const visibleTabs = searchQuery.length > 0
        ? [searchTab, ...baseTabs]
        : baseTabs;

    // 모달 데이터 초기화
    useEffect(() => {
        if (member) {
            setEditedMember(member);
            setActiveTab('info');
            setSearchQuery('');
            setExpandedCsId(null);
            setCurrentAnswer('');
            setEditingAddressId(null);
            setCurrentEditingAddress(null);
        }
    }, [member, isOpen]);

    // 검색 시 탭 전환
    useEffect(() => {
        if (searchQuery.length > 0 && activeTab !== 'search') {
            setActiveTab('search');
        } else if (searchQuery.length === 0 && activeTab === 'search') {
            setActiveTab('info');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchQuery]);


    if (!isOpen || !member) return null;

    // 기본 정보 변경 핸들러
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditedMember(prev => ({ ...prev, [name]: value }));
    };

    // 배송지 수정 내용 변경 핸들러
    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        setCurrentEditingAddress(prev => ({ ...prev, [name]: value }));
    };

    // 배송지 수정 시작
    const handleEditAddressClick = (address) => {
        setEditingAddressId(address.id);
        setCurrentEditingAddress({ ...address });
    };

    // 배송지 수정 저장
    const handleSaveAddress = (addressId) => {
        const updatedAddresses = editedMember.shippingAddresses.map(addr =>
            addr.id === addressId ? currentEditingAddress : addr
        );
        // 모달의 임시 state 업데이트
        setEditedMember(prev => ({ ...prev, shippingAddresses: updatedAddresses }));
        setEditingAddressId(null);
        setCurrentEditingAddress(null);
    };

    // 배송지 수정 취소
    const handleCancelEditAddress = () => {
        setEditingAddressId(null);
        setCurrentEditingAddress(null);
    };

    // CS 항목 확장/축소 토글
    const handleToggleExpandCs = (csId) => {
        if (expandedCsId === csId) {
            setExpandedCsId(null);
            setCurrentAnswer('');
        } else {
            setExpandedCsId(csId);
            const csItem = editedMember.csHistory.find(cs => cs.id === csId);
            setCurrentAnswer(csItem?.answerContent || '');
        }
    };

    // CS 답변 입력 변경 핸들러
    const handleAnswerChange = (e) => {
        setCurrentAnswer(e.target.value);
    };

    // CS 답변 저장 핸들러
    const handleSaveAnswer = (csId) => {
        const updatedCsHistory = editedMember.csHistory.map(cs =>
            cs.id === csId ? { ...cs, answerContent: currentAnswer, status: 'answered' } : cs
        );
        // 모달 임시 state 업데이트
        setEditedMember(prev => ({ ...prev, csHistory: updatedCsHistory }));
        setExpandedCsId(null);
        setCurrentAnswer('');
    };


    // 모달 전체 저장 핸들러
    const handleSave = () => {
        onUpdate(editedMember); // 최종 수정된 member 객체를 전달
        onClose();
    };

    const handleClose = () => {
        onClose();
    };

    // "모든 텍스트" 필터링 함수 (CS 내용, 배송지 상세 포함)
    const getFilteredResults = () => {
        const lowerQuery = searchQuery.toLowerCase();
        if (!lowerQuery) return null;

        const results = {};

        // 1. 기본 정보 (내 정보)
        results.infoMatches = [];
        if (member.name.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '이름', value: member.name });
        if (member.email.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '이메일', value: member.email });
        if (member.phone.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '전화번호', value: member.phone });
        if (member.address.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '기본 주소', value: member.address });
        if (formatDate(member.joinDate).toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '가입일', value: formatDate(member.joinDate) });
        if (formatStatus(member.isDeleted).toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '상태', value: formatStatus(member.isDeleted) });
        if (formatRole(member.role).toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '회원 타입', value: formatRole(member.role) });

        // 2. 권한별 리스트
        if (member.role === 'USER') {
            results.orders = member.orders.filter(order =>
                order.items.toLowerCase().includes(lowerQuery) ||
                order.status.toLowerCase().includes(lowerQuery) ||
                order.date.includes(lowerQuery)
            );
            results.addresses = member.shippingAddresses.filter(addr =>
                addr.label.toLowerCase().includes(lowerQuery) ||
                addr.recipient.toLowerCase().includes(lowerQuery) ||
                addr.address.toLowerCase().includes(lowerQuery) ||
                addr.phone.toLowerCase().includes(lowerQuery) || // 전화번호 검색 추가
                (addr.request && addr.request.toLowerCase().includes(lowerQuery)) // 요청사항 검색 추가
            );
            results.wishlist = member.wishlist.filter(item =>
                item.name.toLowerCase().includes(lowerQuery) ||
                item.producer.toLowerCase().includes(lowerQuery) ||
                item.origin.toLowerCase().includes(lowerQuery)
            );
        }
        if (member.role === 'USER' || member.role === 'FARMER') {
            results.b2b = member.b2bHistory.filter(b2b =>
                b2b.title.toLowerCase().includes(lowerQuery) ||
                b2b.status.toLowerCase().includes(lowerQuery) ||
                b2b.date.includes(lowerQuery)
            );
        }
        // 3. 1:1 문의 (내용 포함)
        results.cs = member.csHistory.filter(cs =>
            cs.title.toLowerCase().includes(lowerQuery) ||
            cs.type.toLowerCase().includes(lowerQuery) ||
            cs.status.toLowerCase().includes(lowerQuery) ||
            cs.date.includes(lowerQuery) ||
            (cs.inquiryContent && cs.inquiryContent.toLowerCase().includes(lowerQuery)) || // 문의 내용 검색
            (cs.answerContent && cs.answerContent.toLowerCase().includes(lowerQuery)) // 답변 내용 검색
        );

        // 4. 관리자 메모
        results.memoMatch = null;
        if (member.adminMemo && member.adminMemo.toLowerCase().includes(lowerQuery)) {
            results.memoMatch = member.adminMemo;
        }

        // 5. 전체 카운트
        results.totalCount = (results.infoMatches?.length || 0) +
            (results.orders?.length || 0) +
            (results.addresses?.length || 0) +
            (results.wishlist?.length || 0) +
            (results.b2b?.length || 0) +
            (results.cs?.length || 0) +
            (results.memoMatch ? 1 : 0);

        return results;
    };


    const renderTabContent = () => {
        // 탭 렌더링 로직
        switch (activeTab) {
            // 통합 검색 탭
            case 'search': {
                const results = getFilteredResults();
                if (!results || results.totalCount === 0) {
                    return (
                        <div>
                            <h4>'{searchQuery}'에 대한 검색 결과</h4>
                            <p className="modal-no-data">검색 결과가 없습니다.</p>
                        </div>
                    );
                }

                return (
                    <div>
                        <h4>'{searchQuery}'에 대한 검색 결과 ({results.totalCount}건)</h4>

                        {results.infoMatches && results.infoMatches.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('info')}>기본 정보 ({results.infoMatches.length}건) ➔</h5>{renderInfoList(results.infoMatches, "")}</div>
                        )}
                        {results.orders && results.orders.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('orders')}>주문 내역 ({results.orders.length}건) ➔</h5>{renderOrderList(results.orders, "")}</div>
                        )}
                        {results.wishlist && results.wishlist.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('wishlist')}>찜한 상품 ({results.wishlist.length}건) ➔</h5>{renderWishlist(results.wishlist, "")}</div>
                        )}
                        {results.addresses && results.addresses.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('addresses')}>배송지 목록 ({results.addresses.length}건) ➔</h5>{renderAddressList(results.addresses, "", null, null, null, null, null, null)}</div>
                        )}
                        {results.b2b && results.b2b.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('b2b')}>B2B 신청 내역 ({results.b2b.length}건) ➔</h5>{renderB2BList(results.b2b, "")}</div>
                        )}
                        {results.cs && results.cs.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('cs')}>1:1 문의 내역 ({results.cs.length}건) ➔</h5>{renderCSList(results.cs, "", null, ()=>{}, '', ()=>{}, ()=>{})}</div>
                        )}
                        {results.memoMatch && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('memo')}>관리자 메모 (1건) ➔</h5>{renderMemoResult(results.memoMatch, "", searchQuery)}</div>
                        )}
                    </div>
                );
            }

            case 'info':
                return (
                    <div className="info-grid">
                        <h4>회원 기본정보</h4>
                        <div className="info-row"><label htmlFor="name">이름</label><input type="text" id="name" name="name" value={editedMember.name} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label htmlFor="email">이메일</label><input type="email" id="email" name="email" value={editedMember.email} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label htmlFor="phone">전화번호</label><input type="text" id="phone" name="phone" value={editedMember.phone} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label htmlFor="address">기본 주소</label><input type="text" id="address" name="address" value={editedMember.address} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label>가입일</label><span>{formatDate(editedMember.joinDate)}</span></div>
                        <div className="info-row"><label>상태</label><span>{formatStatus(editedMember.isDeleted)}</span></div>
                        <div className="info-row"><label htmlFor="role">회원 타입</label><select id="role" name="role" value={editedMember.role} onChange={handleChange} className="modal-select"><option value="USER">일반회원</option><option value="FARMER">농부</option><option value="ADMIN">관리자</option></select></div>
                    </div>
                );
            case 'orders':
                return (
                    <div>
                        <h4>주문 내역 ({editedMember.orders.length}건)</h4>
                        {renderOrderList(editedMember.orders, "주문 내역이 없습니다.")}
                    </div>
                );
            // 배송지 목록 탭 (수정 기능 추가)
            case 'addresses':
                return (
                    <div>
                        <h4>배송지 목록 ({editedMember.shippingAddresses.length}건)</h4>
                        {renderAddressList(
                            editedMember.shippingAddresses,
                            "등록된 배송지가 없습니다.",
                            editingAddressId,
                            currentEditingAddress,
                            handleAddressChange,
                            handleEditAddressClick,
                            handleSaveAddress,
                            handleCancelEditAddress
                        )}
                    </div>
                );
            case 'wishlist':
                return (
                    <div>
                        <h4>찜한 상품 ({editedMember.wishlist.length}건)</h4>
                        {renderWishlist(editedMember.wishlist, "찜한 상품이 없습니다.")}
                    </div>
                );
            case 'b2b':
                return (
                    <div>
                        <h4>B2B 신청 내역 ({editedMember.b2bHistory.length}건)</h4>
                        {renderB2BList(editedMember.b2bHistory, "B2B 신청 내역이 없습니다.")}
                    </div>
                );
            // 1:1 문의 탭 (상세 보기/답변 기능 추가)
            case 'cs':
                return (
                    <div>
                        <h4>1:1 문의 내역 ({editedMember.csHistory.length}건)</h4>
                        {renderCSList(
                            editedMember.csHistory,
                            "1:1 문의 내역이 없습니다.",
                            expandedCsId,
                            handleToggleExpandCs,
                            currentAnswer,
                            handleAnswerChange,
                            handleSaveAnswer
                        )}
                    </div>
                );
            case 'memo':
                return (
                    <div>
                        <h4>관리자 메모</h4>
                        <textarea
                            className="modal-textarea"
                            rows="10"
                            name="adminMemo"
                            value={editedMember.adminMemo || ''}
                            onChange={handleChange}
                            placeholder="이 회원에 대한 관리자 메모를 입력하세요..."
                        />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="admin-member-detail-modal-overlay" onClick={handleClose}>
            <div className="admin-member-detail-modal-content" onClick={e => e.stopPropagation()}>

                <div className="modal-header">
                    <h3>{member.name} 회원 상세 정보</h3>
                    <button className="modal-close-btn" onClick={handleClose}>&times;</button>
                </div>

                <div className="modal-body-container">
                    {/* 사이드바 */}
                    <div className="modal-sidebar">
                        <ul>
                            {visibleTabs.map(tab => (
                                <li key={tab.id} className={activeTab === tab.id ? 'active' : ''} onClick={() => setActiveTab(tab.id)}>
                                    {tab.label}
                                    {tab.id === 'search' && ' 🔎'}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 메인 컨텐츠 */}
                    <div className="modal-main-content">
                        {/* 통합 검색창 */}
                        <input type="text" placeholder="모든 탭에서 검색..." className="modal-search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                        {/* 탭 컨텐츠 */}
                        {renderTabContent()}
                    </div>
                </div>

                {/* 푸터 */}
                <div className="modal-footer">
                    <button className="modal-btn-cancel" onClick={handleClose}>닫기</button>
                    <button className="modal-btn-save" onClick={handleSave}>저장</button>
                </div>
            </div>
        </div>
    );
};

export default AdminMemberDetailModal;