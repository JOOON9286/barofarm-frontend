"use client"

import { useState, useMemo } from "react"
import "../../styles/pages/Farmer/SettlementHistory.css"

const SettlementHistory = () => {
    const [selectedPeriod, setSelectedPeriod] = useState("전체 기간")
    const [selectedStatus, setSelectedStatus] = useState("전체 상태")
    const [selectedSort, setSelectedSort] = useState("최신순")
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedModal, setSelectedModal] = useState(null)

    // 정산 내역 샘플 데이터
    const [settlements] = useState([
        {
            id: 1,
            settlementId: "STL-20241201",
            period: "2024.11.01 ~ 2024.11.30",
            totalSales: 450000,
            settlementAmount: 450000,
            status: "정산완료",
            settlementDate: "2024.12.01",
            orders: [
                { orderId: "ORD-20241115", productName: "유기농 쌀 10kg", quantity: 2, amount: 120000 },
                { orderId: "ORD-20241118", productName: "유기농 배추 3kg", quantity: 5, amount: 75000 },
                { orderId: "ORD-20241125", productName: "유기농 무 2kg", quantity: 8, amount: 96000 },
                { orderId: "ORD-20241128", productName: "유기농 당근 1kg", quantity: 15, amount: 159000 },
            ],
        },
        {
            id: 2,
            settlementId: "STL-20241101",
            period: "2024.10.01 ~ 2024.10.31",
            totalSales: 380000,
            settlementAmount: 380000,
            status: "정산완료",
            settlementDate: "2024.11.01",
            orders: [
                { orderId: "ORD-20241005", productName: "유기농 쌀 10kg", quantity: 1, amount: 60000 },
                { orderId: "ORD-20241012", productName: "유기농 배추 3kg", quantity: 8, amount: 120000 },
                { orderId: "ORD-20241020", productName: "유기농 무 2kg", quantity: 10, amount: 120000 },
                { orderId: "ORD-20241025", productName: "유기농 당근 1kg", quantity: 8, amount: 80000 },
            ],
        },
        {
            id: 3,
            settlementId: "STL-20241001",
            period: "2024.09.01 ~ 2024.09.30",
            totalSales: 520000,
            settlementAmount: 520000,
            status: "정산완료",
            settlementDate: "2024.10.01",
            orders: [
                { orderId: "ORD-20240905", productName: "유기농 쌀 10kg", quantity: 3, amount: 180000 },
                { orderId: "ORD-20240912", productName: "유기농 배추 3kg", quantity: 6, amount: 90000 },
                { orderId: "ORD-20240918", productName: "유기농 무 2kg", quantity: 12, amount: 144000 },
                { orderId: "ORD-20240925", productName: "유기농 당근 1kg", quantity: 10, amount: 106000 },
            ],
        },
        {
            id: 4,
            settlementId: "STL-PENDING",
            period: "2024.12.01 ~ 2024.12.31",
            totalSales: 180000,
            settlementAmount: 180000,
            status: "정산대기",
            settlementDate: "2025.01.01 예정",
            orders: [
                { orderId: "ORD-20241205", productName: "유기농 쌀 10kg", quantity: 1, amount: 60000 },
                { orderId: "ORD-20241210", productName: "유기농 배추 3kg", quantity: 4, amount: 60000 },
                { orderId: "ORD-20241215", productName: "유기농 무 2kg", quantity: 3, amount: 36000 },
                { orderId: "ORD-20241220", productName: "유기농 당근 1kg", quantity: 2, amount: 24000 },
            ],
        },
    ])

    // 필터링된 정산 내역
    const filteredSettlements = useMemo(() => {
        return settlements.filter((settlement) => {
            const periodMatch =
                selectedPeriod === "전체 기간" ||
                (selectedPeriod === "최근 3개월" &&
                    new Date(settlement.settlementDate) >= new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)) ||
                (selectedPeriod === "최근 6개월" &&
                    new Date(settlement.settlementDate) >= new Date(Date.now() - 180 * 24 * 60 * 60 * 1000))

            const statusMatch = selectedStatus === "전체 상태" || settlement.status === selectedStatus

            const searchMatch =
                searchTerm === "" ||
                settlement.settlementId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                settlement.period.includes(searchTerm)

            return periodMatch && statusMatch && searchMatch
        })
    }, [settlements, selectedPeriod, selectedStatus, searchTerm])

    // 통계 계산
    const statistics = useMemo(() => {
        const completedSettlements = filteredSettlements.filter((s) => s.status === "정산완료")
        const pendingSettlements = filteredSettlements.filter((s) => s.status === "정산대기")
        const totalSettlements = filteredSettlements.length
        const totalSalesAmount = filteredSettlements.reduce((sum, s) => sum + s.totalSales, 0)
        const totalSettlementAmount = filteredSettlements.reduce((sum, s) => sum + s.settlementAmount, 0)

        return {
            totalSettlements,
            totalSalesAmount,
            totalSettlementAmount,
            completedCount: completedSettlements.length,
            pendingCount: pendingSettlements.length,
        }
    }, [filteredSettlements])

    const formatPrice = (price) => {
        return new Intl.NumberFormat("ko-KR").format(price)
    }

    const getStatusBadge = (status) => {
        const statusClass = status === "정산완료" ? "completed" : "pending"
        return <span className={`status-badge ${statusClass}`}>{status}</span>
    }

    const openModal = (settlement) => {
        setSelectedModal(settlement)
        document.body.style.overflow = "hidden"
    }

    const closeModal = () => {
        setSelectedModal(null)
        document.body.style.overflow = "unset"
    }

    const handleSearch = () => {
        // 검색 기능은 이미 실시간으로 적용됨
    }

    const handleExcelDownload = () => {
        // 엑셀 다운로드 기능 구현
        console.log("엑셀 다운로드")
    }

    return (
        <div className="settlement-history">
            <h1 className="page-title">정산 내역</h1>

            <div className="stat-cards">
                <div className="stat-card">
                    <div className="stat-value">{statistics.totalSettlements}</div>
                    <div className="stat-label">총 정산건수</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{formatPrice(statistics.totalSalesAmount)}원</div>
                    <div className="stat-label">총 판매금액</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{formatPrice(statistics.totalSettlementAmount)}원</div>
                    <div className="stat-label">총 정산금액</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{statistics.completedCount}</div>
                    <div className="stat-label">정산완료</div>
                </div>
            </div>

            <div className="search-filter-row">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="정산번호, 정산기간, 고객명 검색"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button onClick={handleSearch} className="search-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>
                <div className="filter-selects">
                    <select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)}>
                        <option value="전체 기간">전체 기간</option>
                        <option value="최근 3개월">최근 3개월</option>
                        <option value="최근 6개월">최근 6개월</option>
                    </select>
                    <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
                        <option value="전체 상태">전체 상태</option>
                        <option value="정산완료">정산완료</option>
                        <option value="정산대기">정산대기</option>
                    </select>
                    <select value={selectedSort} onChange={(e) => setSelectedSort(e.target.value)}>
                        <option value="최신순">최신순</option>
                        <option value="오래된순">오래된순</option>
                        <option value="금액높은순">금액높은순</option>
                        <option value="금액낮은순">금액낮은순</option>
                    </select>
                </div>
            </div>

            <div className="list-summary-row">
                <div className="total-count">
                    총 <span>{statistics.totalSettlements}건</span>의 정산 내역이 있습니다.
                </div>
                <button className="excel-btn" onClick={handleExcelDownload}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M7 10L12 15L17 10"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    엑셀 다운로드
                </button>
            </div>

            <div className="data-table">
                <table>
                    <thead>
                    <tr>
                        <th>정산번호</th>
                        <th>정산기간</th>
                        <th>판매금액 / 정산금액</th>
                        <th>상태</th>
                        <th>정산일</th>
                        <th>상세</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredSettlements.map((settlement) => (
                        <tr key={settlement.id}>
                            <td>{settlement.settlementId}</td>
                            <td>{settlement.period}</td>
                            <td className="amount-cell">
                                <div className="amount-comparison">
                                    <div className="sales-amount">
                                        <span className="amount-label">판매금액</span>
                                        <span className="amount-value">{formatPrice(settlement.totalSales)}원</span>
                                    </div>
                                    <div className="settlement-amount">
                                        <span className="amount-label">정산금액</span>
                                        <span className="amount-value settlement-highlight">
                        {formatPrice(settlement.settlementAmount)}원
                      </span>
                                    </div>
                                </div>
                            </td>
                            <td>{getStatusBadge(settlement.status)}</td>
                            <td>{settlement.settlementDate}</td>
                            <td>
                                <button className="detail-btn" onClick={() => openModal(settlement)}>
                                    상세보기
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {filteredSettlements.length === 0 && (
                <div className="no-data">
                    <p>정산 내역이 없습니다.</p>
                </div>
            )}

            {/* 정산 상세 모달 */}
            {selectedModal && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>정산 상세 정보</h2>
                            <button className="close-button" onClick={closeModal}>
                                ×
                            </button>
                        </div>

                        <div className="modal-body">
                            <div className="settlement-info">
                                <div className="info-row">
                                    <span className="label">정산번호:</span>
                                    <span className="value">{selectedModal.settlementId}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">정산기간:</span>
                                    <span className="value">{selectedModal.period}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">정산상태:</span>
                                    <span className="value">{getStatusBadge(selectedModal.status)}</span>
                                </div>
                                <div className="info-row">
                                    <span className="label">정산일:</span>
                                    <span className="value">{selectedModal.settlementDate}</span>
                                </div>
                            </div>

                            <div className="settlement-summary-modal">
                                <h3>정산 요약</h3>
                                <div className="summary-table">
                                    <div className="summary-row">
                                        <span>총 판매금액</span>
                                        <span>{formatPrice(selectedModal.totalSales)}원</span>
                                    </div>
                                    <div className="summary-row total">
                                        <span>정산금액</span>
                                        <span>{formatPrice(selectedModal.settlementAmount)}원</span>
                                    </div>
                                </div>
                            </div>

                            <div className="order-details">
                                <h3>주문 상세</h3>
                                <table className="order-table">
                                    <thead>
                                    <tr>
                                        <th>주문번호</th>
                                        <th>상품명</th>
                                        <th>수량</th>
                                        <th>판매금액</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {selectedModal.orders.map((order, index) => (
                                        <tr key={index}>
                                            <td>{order.orderId}</td>
                                            <td>{order.productName}</td>
                                            <td>{order.quantity}개</td>
                                            <td>{formatPrice(order.amount)}원</td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SettlementHistory
