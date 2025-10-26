import React, { useState, useEffect } from 'react';
// CSS 파일 경로 확인
import '../../styles/components/admin/AdminFarmerDetailModal.css';

// 농부 모달 전용 탭 정의
const allTabs = [
    { id: 'info', label: '내 정보' },
    { id: 'products', label: '상품 내역' },
    { id: 'sales', label: '판매 내역' },
    { id: 'payouts', label: '정산 내역' },
    { id: 'business', label: '사업자 정보' },
    { id: 'cs', label: '1:1 문의 내역' },
    { id: 'memo', label: '관리자 메모' }
];

// 검색 결과 탭 정의
const searchTab = { id: 'search', label: '검색 결과' };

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

const formatStatus = (isDeleted) => {
    return isDeleted ? '탈퇴' : '정상';
};

const formatCSStatus = (status) => {
    if (status === 'answered') return 'cs-status-answered';
    return 'cs-status-pending';
};

const formatPayoutStatus = (status) => {
    if (status === '정산완료') return 'status-approved';
    return 'status-pending';
};

// --- 검색 결과 렌더링 헬퍼 함수들 ---

const renderProductList = (products, noDataMsg) => {
    if (products.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return products.map(p => (
        <div key={p.id} className="modal-list-item product">
            <span>{p.category}</span>
            <span>{p.name}</span>
            <strong>{p.price.toLocaleString()}원</strong>
            <span>{p.status} (재고: {p.stock}개)</span>
        </div>
    ));
};

const renderSalesList = (sales, noDataMsg) => {
    if (sales.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return sales.map(s => (
        <div key={s.id} className="modal-list-item">
            <span>{s.date}</span>
            <span>{s.items} (구매자: {s.customer})</span>
            <strong>{s.total.toLocaleString()}원</strong>
            <span>{s.status}</span>
        </div>
    ));
};

const renderPayoutList = (payouts, noDataMsg) => {
    if (payouts.length === 0) return <p className="modal-no-data small">{noDataMsg}</p>;
    return payouts.map(p => (
        <div key={p.id} className="modal-list-item payout">
            <span>{p.date}</span>
            <strong>{p.amount.toLocaleString()}원</strong>
            <span>{p.method}</span>
            <span className={`modal-status-badge ${formatPayoutStatus(p.status)}`}>
                {p.status}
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

const renderBusinessInfoList = (infoMatches, noDataMsg) => {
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
const AdminFarmerDetailModal = ({ isOpen, onClose, farmer, onUpdate }) => {
    const [activeTab, setActiveTab] = useState('info');
    const [editedFarmer, setEditedFarmer] = useState(farmer);
    const [searchQuery, setSearchQuery] = useState('');

    // CS 확장/답변 State
    const [expandedCsId, setExpandedCsId] = useState(null);
    const [currentAnswer, setCurrentAnswer] = useState('');

    const visibleTabs = searchQuery.length > 0
        ? [searchTab, ...allTabs]
        : allTabs;

    // 모달 데이터 초기화
    useEffect(() => {
        if (farmer) {
            setEditedFarmer(farmer);
            setActiveTab('info');
            setSearchQuery('');
            setExpandedCsId(null); // CS 확장 초기화
            setCurrentAnswer('');
        }
    }, [farmer, isOpen]);

    // 검색 시 탭 전환
    useEffect(() => {
        if (searchQuery.length > 0 && activeTab !== 'search') {
            setActiveTab('search');
        } else if (searchQuery.length === 0 && activeTab === 'search') {
            setActiveTab('info');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchQuery]);


    if (!isOpen || !farmer) return null;

    // input, textarea 변경 핸들러
    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name.startsWith("businessInfo.")) {
            const field = name.split(".")[1];
            setEditedFarmer(prev => ({
                ...prev,
                businessInfo: {
                    ...prev.businessInfo,
                    [field]: value
                }
            }));
        } else {
            setEditedFarmer(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    // CS 항목 확장/축소 토글
    const handleToggleExpandCs = (csId) => {
        if (expandedCsId === csId) {
            setExpandedCsId(null);
            setCurrentAnswer('');
        } else {
            setExpandedCsId(csId);
            const csItem = editedFarmer.csHistory.find(cs => cs.id === csId);
            setCurrentAnswer(csItem?.answerContent || '');
        }
    };

    // CS 답변 입력 변경 핸들러
    const handleAnswerChange = (e) => {
        setCurrentAnswer(e.target.value);
    };

    // CS 답변 저장 핸들러
    const handleSaveAnswer = (csId) => {
        const updatedCsHistory = editedFarmer.csHistory.map(cs =>
            cs.id === csId ? { ...cs, answerContent: currentAnswer, status: 'answered' } : cs
        );
        // 모달 임시 state 업데이트
        setEditedFarmer(prev => ({ ...prev, csHistory: updatedCsHistory }));
        setExpandedCsId(null); // 답변 저장 후 닫기
        setCurrentAnswer('');
    };

    // 모달 전체 저장 핸들러
    const handleSave = () => {
        onUpdate(editedFarmer);
        onClose();
    };

    const handleClose = () => {
        onClose();
    };

    // "모든 텍스트" 필터링 함수 (CS 내용 포함)
    const getFilteredResults = () => {
        const lowerQuery = searchQuery.toLowerCase();
        if (!lowerQuery) return null;

        const results = {};

        // 1. 기본 정보 (내 정보)
        results.infoMatches = [];
        if (farmer.farmerName.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '농부 이름', value: farmer.farmerName });
        if (farmer.farmName.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '농장 이름', value: farmer.farmName });
        if (farmer.email.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '이메일', value: farmer.email });
        if (farmer.phone.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '전화번호', value: farmer.phone });
        if (farmer.address.toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '주소', value: farmer.address });
        if (formatDate(farmer.joinDate).toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '가입일', value: formatDate(farmer.joinDate) });
        if (formatStatus(farmer.isDeleted).toLowerCase().includes(lowerQuery)) results.infoMatches.push({ label: '상태', value: formatStatus(farmer.isDeleted) });

        // 2. 상품 내역
        results.products = farmer.products.filter(p =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery) ||
            p.status.toLowerCase().includes(lowerQuery)
        );

        // 3. 판매 내역
        results.sales = farmer.salesHistory.filter(s =>
            s.items.toLowerCase().includes(lowerQuery) ||
            s.status.toLowerCase().includes(lowerQuery) ||
            s.date.includes(lowerQuery) ||
            s.customer.toLowerCase().includes(lowerQuery)
        );

        // 4. 정산 내역
        results.payouts = farmer.payoutsHistory.filter(p =>
            p.date.includes(lowerQuery) ||
            p.status.toLowerCase().includes(lowerQuery) ||
            p.method.toLowerCase().includes(lowerQuery)
        );

        // 5. 사업자 정보
        results.businessMatches = [];
        const biz = farmer.businessInfo;
        if (biz.businessNumber.toLowerCase().includes(lowerQuery)) results.businessMatches.push({ label: '사업자 번호', value: biz.businessNumber });
        if (biz.ownerName.toLowerCase().includes(lowerQuery)) results.businessMatches.push({ label: '대표자명', value: biz.ownerName });
        if (biz.businessType.toLowerCase().includes(lowerQuery)) results.businessMatches.push({ label: '업태/종목', value: biz.businessType });
        if (biz.businessAddress.toLowerCase().includes(lowerQuery)) results.businessMatches.push({ label: '사업장 주소', value: biz.businessAddress });

        // 6. 1:1 문의 내역 (내용 포함)
        results.cs = farmer.csHistory.filter(cs =>
            cs.title.toLowerCase().includes(lowerQuery) ||
            cs.type.toLowerCase().includes(lowerQuery) ||
            cs.status.toLowerCase().includes(lowerQuery) ||
            cs.date.includes(lowerQuery) ||
            (cs.inquiryContent && cs.inquiryContent.toLowerCase().includes(lowerQuery)) ||
            (cs.answerContent && cs.answerContent.toLowerCase().includes(lowerQuery))
        );

        // 7. 관리자 메모
        results.memoMatch = null;
        if (farmer.adminMemo && farmer.adminMemo.toLowerCase().includes(lowerQuery)) {
            results.memoMatch = farmer.adminMemo;
        }

        // 8. 전체 카운트
        results.totalCount = (results.infoMatches?.length || 0) +
            (results.products?.length || 0) +
            (results.sales?.length || 0) +
            (results.payouts?.length || 0) +
            (results.businessMatches?.length || 0) +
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
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('info')}>내 정보 ({results.infoMatches.length}건) ➔</h5>{renderInfoList(results.infoMatches, "")}</div>
                        )}
                        {results.products && results.products.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('products')}>상품 내역 ({results.products.length}건) ➔</h5>{renderProductList(results.products, "")}</div>
                        )}
                        {results.sales && results.sales.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('sales')}>판매 내역 ({results.sales.length}건) ➔</h5>{renderSalesList(results.sales, "")}</div>
                        )}
                        {results.payouts && results.payouts.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('payouts')}>정산 내역 ({results.payouts.length}건) ➔</h5>{renderPayoutList(results.payouts, "")}</div>
                        )}
                        {results.businessMatches && results.businessMatches.length > 0 && (
                            <div className="search-result-section"><h5 className="search-result-heading clickable" onClick={() => setActiveTab('business')}>사업자 정보 ({results.businessMatches.length}건) ➔</h5>{renderBusinessInfoList(results.businessMatches, "")}</div>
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
                        <h4>농부 기본정보</h4>
                        <div className="info-row"><label htmlFor="farmerName">농부 이름</label><input type="text" id="farmerName" name="farmerName" value={editedFarmer.farmerName} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label htmlFor="farmName">농장 이름</label><input type="text" id="farmName" name="farmName" value={editedFarmer.farmName} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label htmlFor="email">이메일</label><input type="email" id="email" name="email" value={editedFarmer.email} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label htmlFor="phone">전화번호</label><input type="text" id="phone" name="phone" value={editedFarmer.phone} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label htmlFor="address">주소</label><input type="text" id="address" name="address" value={editedFarmer.address} onChange={handleChange} className="modal-input" /></div>
                        <div className="info-row"><label>가입일</label><span>{formatDate(editedFarmer.joinDate)}</span></div>
                        <div className="info-row"><label>상태</label><span>{formatStatus(editedFarmer.isDeleted)}</span></div>
                    </div>
                );
            case 'products':
                return (
                    <div>
                        <h4>상품 내역 ({farmer.products.length}건)</h4>
                        {renderProductList(farmer.products, "등록된 상품이 없습니다.")}
                    </div>
                );
            case 'sales':
                return (
                    <div>
                        <h4>판매 내역 ({farmer.salesHistory.length}건)</h4>
                        {renderSalesList(farmer.salesHistory, "판매 내역이 없습니다.")}
                    </div>
                );
            case 'payouts':
                return (
                    <div>
                        <h4>정산 내역 ({farmer.payoutsHistory.length}건)</h4>
                        {renderPayoutList(farmer.payoutsHistory, "정산 내역이 없습니다.")}
                    </div>
                );
            case 'business':
                return (
                    <div>
                        <h4>사업자 정보</h4>
                        <div className="info-grid">
                            <div className="info-row"><label htmlFor="businessInfo.businessNumber">사업자 번호</label><input type="text" id="businessInfo.businessNumber" name="businessInfo.businessNumber" value={editedFarmer.businessInfo.businessNumber} onChange={handleChange} className="modal-input" /></div>
                            <div className="info-row"><label htmlFor="businessInfo.ownerName">대표자명</label><input type="text" id="businessInfo.ownerName" name="businessInfo.ownerName" value={editedFarmer.businessInfo.ownerName} onChange={handleChange} className="modal-input" /></div>
                            <div className="info-row"><label htmlFor="businessInfo.businessType">업태/종목</label><input type="text" id="businessInfo.businessType" name="businessInfo.businessType" value={editedFarmer.businessInfo.businessType} onChange={handleChange} className="modal-input" /></div>
                            <div className="info-row"><label htmlFor="businessInfo.businessAddress">사업장 주소</label><input type="text" id="businessInfo.businessAddress" name="businessInfo.businessAddress" value={editedFarmer.businessInfo.businessAddress} onChange={handleChange} className="modal-input" /></div>
                        </div>
                        <h5 className="business-license-title">사업자 등록증 이미지</h5>
                        <img src={farmer.businessInfo.licenseImg} alt="사업자 등록증" className="business-license-img" />
                    </div>
                );
            // 1:1 문의 탭 (상세 보기/답변 기능 추가)
            case 'cs':
                return (
                    <div>
                        <h4>1:1 문의 내역 ({editedFarmer.csHistory.length}건)</h4>
                        {renderCSList(
                            editedFarmer.csHistory,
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
                            value={editedFarmer.adminMemo || ''}
                            onChange={handleChange}
                            placeholder="이 농부에 대한 관리자 메모를 입력하세요..."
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
                    <h3>{farmer.farmName} (농부: {farmer.farmerName}) 상세 정보</h3>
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

export default AdminFarmerDetailModal;