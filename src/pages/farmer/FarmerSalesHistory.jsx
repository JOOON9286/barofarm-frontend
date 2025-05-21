"use client"

import { useState, useEffect } from "react"
import "../../styles/pages/Farmer/FarmerSalesHistory.css"

const FarmerSalesHistory = () => {
    // 판매 내역 상태
    const [salesData, setSalesData] = useState([])
    const [filteredSales, setFilteredSales] = useState([])

    // 필터링 및 검색 상태
    const [searchTerm, setSearchTerm] = useState("")
    const [dateFilter, setDateFilter] = useState("all")
    const [statusFilter, setStatusFilter] = useState("all")
    const [sortOption, setSortOption] = useState("newest")

    // 페이지네이션 상태
    const [currentPage, setCurrentPage] = useState(1)
    const salesPerPage = 10

    // 통계 데이터
    const [stats, setStats] = useState({
        totalSales: 0,
        totalRevenue: 0,
        completedOrders: 0,
        pendingOrders: 0,
    })

    // 모달 상태
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedSale, setSelectedSale] = useState(null)

    // ESC 키로 모달 닫기
    useEffect(() => {
        const handleEscKey = (event) => {
            if (event.key === "Escape" && isModalOpen) {
                closeModal()
            }
        }

        window.addEventListener("keydown", handleEscKey)

        // 모달이 열려있을 때 body 스크롤 방지
        if (isModalOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }

        return () => {
            window.removeEventListener("keydown", handleEscKey)
            document.body.style.overflow = "auto"
        }
    }, [isModalOpen])

    // 샘플 데이터 로드
    useEffect(() => {
        // 실제로는 API에서 데이터를 가져오겠지만, 여기서는 샘플 데이터 사용
        const generateSampleData = () => {
            const statuses = ["배송완료", "배송중", "결제완료", "주문취소"]
            const productNames = [
                "유기농 당근 1kg",
                "유기농 오이 3개",
                "유기농 애호박 1개",
                "유기농 양상추 1개",
                "유기농 쌈채소 200g",
                "유기농 콩나물 150g",
            ]

            const sampleData = []

            // 오늘 날짜
            const today = new Date()

            // 최근 3개월 동안의 판매 데이터 생성
            for (let i = 0; i < 50; i++) {
                const orderDate = new Date(today)
                orderDate.setDate(today.getDate() - Math.floor(Math.random() * 90)) // 최근 90일 내의 랜덤 날짜

                const productIndex = Math.floor(Math.random() * productNames.length)
                const quantity = Math.floor(Math.random() * 5) + 1
                const price = [4900, 3000, 1800, 3500, 4500, 3200][productIndex]
                const discount = [18, 25, 40, 0, 10, 36][productIndex]
                const discountedPrice = Math.round(price * (1 - discount / 100))
                const totalPrice = discountedPrice * quantity

                sampleData.push({
                    id: 1000 + i,
                    orderNumber: `ORD-${2023}${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`,
                    productName: productNames[productIndex],
                    productId: productIndex + 1,
                    quantity: quantity,
                    price: price,
                    discount: discount,
                    totalPrice: totalPrice,
                    orderDate: orderDate.toISOString().split("T")[0],
                    status: statuses[Math.floor(Math.random() * statuses.length)],
                    customerName: `고객${Math.floor(Math.random() * 100) + 1}`,
                    paymentMethod: Math.random() > 0.5 ? "카드결제" : "계좌이체",
                })
            }

            return sampleData.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
        }

        const sampleSales = generateSampleData()
        setSalesData(sampleSales)
        setFilteredSales(sampleSales)

        // 통계 계산
        calculateStats(sampleSales)
    }, [])

    // 통계 계산 함수
    const calculateStats = (data) => {
        const stats = {
            totalSales: data.length,
            totalRevenue: data.reduce((sum, item) => sum + item.totalPrice, 0),
            completedOrders: data.filter((item) => item.status === "배송완료").length,
            pendingOrders: data.filter((item) => ["배송중", "결제완료"].includes(item.status)).length,
        }

        setStats(stats)
    }

    // 주문 취소 핸들러
    const handleCancelOrder = (orderId) => {
        // 실제 환경에서는 API 호출을 통해 서버에 취소 요청을 보내야 합니다
        // 여기서는 로컬 상태만 업데이트합니다
        const updatedSalesData = salesData.filter((sale) => sale.id !== orderId)
        setSalesData(updatedSalesData)

        // 모달 닫기
        closeModal()

        // 통계 다시 계산
        calculateStats(updatedSalesData)
    }

    // 배송 완료 핸들러
    const handleCompleteDelivery = (orderId) => {
        // 실제 환경에서는 API 호출을 통해 서버에 상태 변경 요청을 보내야 합니다
        // 여기서는 로컬 상태만 업데이트합니다
        const updatedSalesData = salesData.map((sale) => {
            if (sale.id === orderId) {
                return { ...sale, status: "배송완료" }
            }
            return sale
        })

        setSalesData(updatedSalesData)

        // 모달 닫기
        closeModal()

        // 통계 다시 계산
        calculateStats(updatedSalesData)
    }

    // 배송 시작 핸들러
    const handleStartShipping = (orderId) => {
        // 실제 환경에서는 API 호출을 통해 서버에 상태 변경 요청을 보내야 합니다
        // 여기서는 로컬 상태만 업데이트합니다
        const updatedSalesData = salesData.map((sale) => {
            if (sale.id === orderId) {
                return { ...sale, status: "배송중" }
            }
            return sale
        })

        setSalesData(updatedSalesData)

        // 모달 닫기
        closeModal()

        // 통계 다시 계산
        calculateStats(updatedSalesData)
    }

    // 필터링 및 검색 로직
    useEffect(() => {
        let result = [...salesData]

        // 검색어 필터링
        if (searchTerm) {
            result = result.filter(
                (sale) =>
                    sale.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    sale.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    sale.customerName.toLowerCase().includes(searchTerm.toLowerCase()),
            )
        }

        // 날짜 필터링
        if (dateFilter !== "all") {
            const today = new Date()
            const filterDate = new Date(today)

            switch (dateFilter) {
                case "today":
                    // 오늘 날짜만 필터링
                    result = result.filter((sale) => sale.orderDate === today.toISOString().split("T")[0])
                    break
                case "week":
                    // 최근 7일
                    filterDate.setDate(today.getDate() - 7)
                    result = result.filter((sale) => new Date(sale.orderDate) >= filterDate)
                    break
                case "month":
                    // 최근 30일
                    filterDate.setDate(today.getDate() - 30)
                    result = result.filter((sale) => new Date(sale.orderDate) >= filterDate)
                    break
                case "threeMonths":
                    // 최근 90일
                    filterDate.setDate(today.getDate() - 90)
                    result = result.filter((sale) => new Date(sale.orderDate) >= filterDate)
                    break
                default:
                    break
            }
        }

        // 상태 필터링
        if (statusFilter !== "all") {
            result = result.filter((sale) => sale.status === statusFilter)
        }

        // 정렬
        switch (sortOption) {
            case "newest":
                result.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
                break
            case "oldest":
                result.sort((a, b) => new Date(a.orderDate) - new Date(b.orderDate))
                break
            case "priceHigh":
                result.sort((a, b) => b.totalPrice - a.totalPrice)
                break
            case "priceLow":
                result.sort((a, b) => a.totalPrice - b.totalPrice)
                break
            default:
                break
        }

        setFilteredSales(result)
        setCurrentPage(1) // 필터링 시 첫 페이지로 리셋
    }, [salesData, searchTerm, dateFilter, statusFilter, sortOption])

    // 페이지네이션 로직
    const indexOfLastSale = currentPage * salesPerPage
    const indexOfFirstSale = indexOfLastSale - salesPerPage
    const currentSales = filteredSales.slice(indexOfFirstSale, indexOfLastSale)
    const totalPages = Math.ceil(filteredSales.length / salesPerPage)

    // 페이지 변경 핸들러
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber)
    }

    // 상세보기 핸들러
    const handleViewDetails = (sale) => {
        console.log("상세보기 버튼 클릭:", sale)
        setSelectedSale(sale)
        setIsModalOpen(true)
    }

    // 모달 닫기 핸들러
    const closeModal = () => {
        setIsModalOpen(false)
        setSelectedSale(null)
    }

    // 날짜 포맷 함수
    const formatDate = (dateString) => {
        const options = { year: "numeric", month: "2-digit", day: "2-digit" }
        return new Date(dateString).toLocaleDateString("ko-KR", options)
    }

    // 상태에 따른 배지 클래스
    const getStatusBadgeClass = (status) => {
        switch (status) {
            case "배송완료":
                return "status-badge completed"
            case "배송중":
                return "status-badge shipping"
            case "결제완료":
                return "status-badge paid"
            case "주문취소":
                return "status-badge cancelled"
            default:
                return "status-badge"
        }
    }

    return (
        <div className="sales-history-container">
            <h2 className="page-title">판매 내역</h2>

            {/* 통계 카드 */}
            <div className="sales-stats">
                <div className="stat-card">
                    <div className="stat-value">{stats.totalSales.toLocaleString()}</div>
                    <div className="stat-label">총 판매건수</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.totalRevenue.toLocaleString()}원</div>
                    <div className="stat-label">총 판매금액</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.completedOrders.toLocaleString()}</div>
                    <div className="stat-label">배송완료</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.pendingOrders.toLocaleString()}</div>
                    <div className="stat-label">진행중</div>
                </div>
            </div>

            {/* 필터 및 검색 */}
            <div className="sales-filter">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="상품명, 주문번호, 고객명 검색"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="search-button">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                </div>

                <div className="filter-options">
                    <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                        <option value="all">전체 기간</option>
                        <option value="today">오늘</option>
                        <option value="week">최근 7일</option>
                        <option value="month">최근 30일</option>
                        <option value="threeMonths">최근 90일</option>
                    </select>

                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="all">전체 상태</option>
                        <option value="배송완료">배송완료</option>
                        <option value="배송중">배송중</option>
                        <option value="결제완료">결제완료</option>
                        <option value="주문취소">주문취소</option>
                    </select>

                    <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                        <option value="newest">최신순</option>
                        <option value="oldest">오래된순</option>
                        <option value="priceHigh">금액 높은순</option>
                        <option value="priceLow">금액 낮은순</option>
                    </select>
                </div>
            </div>

            {/* 판매 내역 요약 */}
            <div className="sales-summary">
                <p>
                    총 <span className="highlight">{filteredSales.length}</span>건의 판매 내역이 있습니다.
                </p>
                <button className="export-button">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    엑셀 다운로드
                </button>
            </div>

            {/* 판매 내역 테이블 */}
            <div className="sales-table-container">
                <table className="sales-table">
                    <thead>
                    <tr>
                        <th>주문번호</th>
                        <th>주문일자</th>
                        <th>상품명</th>
                        <th>수량</th>
                        <th>판매금액</th>
                        <th>고객명</th>
                        <th>결제방법</th>
                        <th>상태</th>
                        <th>상세</th>
                    </tr>
                    </thead>
                    <tbody>
                    {currentSales.length > 0 ? (
                        currentSales.map((sale) => (
                            <tr key={sale.id}>
                                <td>{sale.orderNumber}</td>
                                <td>{formatDate(sale.orderDate)}</td>
                                <td className="product-name">{sale.productName}</td>
                                <td>{sale.quantity}개</td>
                                <td className="price-cell">{sale.totalPrice.toLocaleString()}원</td>
                                <td>{sale.customerName}</td>
                                <td>{sale.paymentMethod}</td>
                                <td>
                                    <span className={getStatusBadgeClass(sale.status)}>{sale.status}</span>
                                </td>
                                <td>
                                    <button className="detail-button" onClick={() => handleViewDetails(sale)}>
                                        상세보기
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="9" className="no-sales">
                                판매 내역이 없습니다.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            {/* 페이지네이션 */}
            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        className="pagination-button"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        &lt;
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                            key={page}
                            className={`pagination-button ${currentPage === page ? "active" : ""}`}
                            onClick={() => handlePageChange(page)}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        className="pagination-button"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        &gt;
                    </button>
                </div>
            )}

            {/* 상세보기 모달 */}
            {isModalOpen && selectedSale && (
                <div className="modal-overlay">
                    <div className="modal-container">
                        <div className="modal-header">
                            <h3>주문 상세 정보</h3>
                            <button className="modal-close-button" onClick={closeModal}>
                                ×
                            </button>
                        </div>
                        <div className="modal-content">
                            <div className="order-info-section">
                                <table className="detail-table">
                                    <tbody>
                                    <tr>
                                        <td>주문번호</td>
                                        <td>{selectedSale.orderNumber}</td>
                                    </tr>
                                    <tr>
                                        <td>주문일자</td>
                                        <td>{formatDate(selectedSale.orderDate)}</td>
                                    </tr>
                                    <tr>
                                        <td>주문상태</td>
                                        <td>
                                            <span className={getStatusBadgeClass(selectedSale.status)}>{selectedSale.status}</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>고객명</td>
                                        <td>{selectedSale.customerName}</td>
                                    </tr>
                                    </tbody>
                                </table>

                                {selectedSale.status !== "주문취소" && selectedSale.status !== "배송완료" && (
                                    <div style={{ textAlign: "center", marginTop: "15px" }}>
                                        <button className="cancel-order-button" onClick={() => handleCancelOrder(selectedSale.id)}>
                                            주문취소
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="product-info-section">
                                <h4>상품 정보</h4>
                                <table className="detail-table">
                                    <thead>
                                    <tr>
                                        <th>상품명</th>
                                        <th>단가</th>
                                        <th>수량</th>
                                        <th>할인율</th>
                                        <th>판매가</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr>
                                        <td>{selectedSale.productName}</td>
                                        <td>{selectedSale.price.toLocaleString()}원</td>
                                        <td>{selectedSale.quantity}개</td>
                                        <td>{selectedSale.discount}%</td>
                                        <td>{selectedSale.totalPrice.toLocaleString()}원</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>

                            {selectedSale.status !== "주문취소" && (
                                <div className="action-buttons">
                                    {selectedSale.status === "결제완료" && (
                                        <button className="action-button shipping" onClick={() => handleStartShipping(selectedSale.id)}>
                                            배송 시작
                                        </button>
                                    )}
                                    {selectedSale.status === "배송중" && (
                                        <button className="action-button complete" onClick={() => handleCompleteDelivery(selectedSale.id)}>
                                            배송 완료
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default FarmerSalesHistory
