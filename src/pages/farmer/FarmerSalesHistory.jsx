"use client"

import { useState, useEffect } from "react"
import "../../styles/pages/Farmer/FarmerSalesHistory.css"

const FarmerSalesHistory = () => {
    // 판매 내역 상태
    const [salesData, setSalesData] = useState([])
    const [filteredSales, setFilteredSales] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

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
        totalOrders: 0,
        totalRevenue: 0,
        completedOrders: 0,
        pendingOrders: 0,
    })

    // 모달 상태
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedOrder, setSelectedOrder] = useState(null)

    // 상태 매핑 함수
    const mapStatus = (apiStatus) => {
        const statusMap = {
            PENDING: "결제대기",
            PAID: "결제완료",
            PAYMENT_COMPLETED: "결제완료",
            SHIPPING: "배송중",
            COMPLETED: "배송완료",
            CANCELLED: "주문취소",
        }
        return statusMap[apiStatus] || apiStatus
    }

    // 결제방법 매핑 함수
    const mapPaymentMethod = (apiMethod) => {
        const methodMap = {
            CARD: "카드결제",
            BANK_TRANSFER: "계좌이체",
            TOSS: "토스페이",
        }
        return methodMap[apiMethod] || apiMethod
    }

    // API 데이터를 화면용 데이터로 변환 (주문 단위로 그룹핑)
    const transformApiData = (apiData) => {
        console.log("🔄 API 데이터 변환 시작:", apiData)

        const transformedData = apiData.map((order) => {
            console.log("📦 주문 데이터 처리:", order)

            // 주문에 포함된 상품들의 총 개수 계산
            const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0)

            // 대표 상품명 생성 (첫 번째 상품명 + 외 N개)
            const representativeProductName =
                order.items.length > 1
                    ? `${order.items[0].productName} 외 ${order.items.length - 1}개`
                    : order.items[0].productName

            const transformedOrder = {
                id: order.orderId,
                orderId: order.orderId,
                orderNumber: order.orderNumber,
                representativeProductName,
                totalItems,
                totalAmount: order.totalAmount,
                orderDate: order.orderedAt.split("T")[0],
                status: mapStatus(order.status),
                customerName: order.buyerName,
                paymentMethod: mapPaymentMethod(order.paymentMethod),
                items: order.items, // 전체 상품 목록 보관
                originalOrderData: order,
            }

            console.log("✅ 변환된 주문:", transformedOrder)
            return transformedOrder
        })

        // 주문번호 기준 내림차순 정렬 (큰 번호부터)
        transformedData.sort((a, b) => b.orderId - a.orderId)

        console.log("🎯 최종 변환된 데이터:", transformedData)
        return transformedData
    }

    // 판매 내역 API 호출
    const fetchSalesHistory = async () => {
        try {
            setLoading(true)
            setError(null)

            const token = localStorage.getItem("accessToken")
            console.log("🔑 사용할 토큰:", token ? "토큰 존재" : "토큰 없음")

            if (!token) {
                throw new Error("인증 토큰이 없습니다.")
            }

            console.log("📡 API 호출 시작: http://localhost:8080/api/order/sales/history")

            const response = await fetch("http://localhost:8080/api/order/sales/history", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            })

            console.log("📨 API 응답 상태:", response.status, response.statusText)

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error("인증이 만료되었습니다. 다시 로그인해주세요.")
                } else if (response.status === 403) {
                    throw new Error("농부 권한이 필요합니다. 농부 계정으로 로그인해주세요.")
                } else {
                    throw new Error("판매 내역을 불러오는데 실패했습니다.")
                }
            }

            const apiData = await response.json()
            console.log("📋 받은 API 데이터:", apiData)
            console.log("📊 데이터 타입:", typeof apiData, "배열 여부:", Array.isArray(apiData))
            console.log("📈 데이터 길이:", apiData?.length || 0)

            const transformedData = transformApiData(apiData)

            setSalesData(transformedData)
            setFilteredSales(transformedData)
            calculateStats(transformedData)

            console.log("✅ 데이터 설정 완료")
        } catch (err) {
            console.error("❌ 판매 내역 조회 오류:", err)
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    // 컴포넌트 마운트 시 데이터 로드
    useEffect(() => {
        console.log("🚀 컴포넌트 마운트 - API 호출 시작")
        fetchSalesHistory()
    }, [])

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

    // 통계 계산 함수 (주문 기준으로 변경)
    const calculateStats = (data) => {
        const stats = {
            totalOrders: data.length,
            totalRevenue: data.reduce((sum, order) => sum + order.totalAmount, 0),
            completedOrders: data.filter((order) => order.status === "배송완료").length,
            pendingOrders: data.filter((order) => ["배송중", "결제완료"].includes(order.status)).length,
        }

        console.log("📊 계산된 통계:", stats)
        setStats(stats)
    }

    // 필터링 및 검색 로직 (주문 기준으로 변경)
    useEffect(() => {
        let result = [...salesData]

        // 검색어 필터링 (주문에 포함된 모든 상품명도 검색 대상에 포함)
        if (searchTerm) {
            result = result.filter(
                (order) =>
                    order.representativeProductName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    order.items.some((item) => item.productName.toLowerCase().includes(searchTerm.toLowerCase())),
            )
        }

        // 날짜 필터링
        if (dateFilter !== "all") {
            const today = new Date()
            const filterDate = new Date(today)

            switch (dateFilter) {
                case "today":
                    result = result.filter((order) => order.orderDate === today.toISOString().split("T")[0])
                    break
                case "week":
                    filterDate.setDate(today.getDate() - 7)
                    result = result.filter((order) => new Date(order.orderDate) >= filterDate)
                    break
                case "month":
                    filterDate.setDate(today.getDate() - 30)
                    result = result.filter((order) => new Date(order.orderDate) >= filterDate)
                    break
                case "threeMonths":
                    filterDate.setDate(today.getDate() - 90)
                    result = result.filter((order) => new Date(order.orderDate) >= filterDate)
                    break
                default:
                    break
            }
        }

        // 상태 필터링
        if (statusFilter !== "all") {
            result = result.filter((order) => order.status === statusFilter)
        }

        // 정렬 (주문 기준으로 변경)
        switch (sortOption) {
            case "newest":
                result.sort((a, b) => b.orderId - a.orderId) // 주문번호 기준 내림차순
                break
            case "oldest":
                result.sort((a, b) => a.orderId - b.orderId) // 주문번호 기준 오름차순
                break
            case "priceHigh":
                result.sort((a, b) => b.totalAmount - a.totalAmount)
                break
            case "priceLow":
                result.sort((a, b) => a.totalAmount - b.totalAmount)
                break
            default:
                result.sort((a, b) => b.orderId - a.orderId) // 기본값도 주문번호 내림차순
                break
        }

        console.log("🔍 필터링 결과:", result.length, "건")
        setFilteredSales(result)
        setCurrentPage(1)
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
            case "결제대기":
                return "status-badge pending"
            case "주문취소":
                return "status-badge cancelled"
            default:
                return "status-badge"
        }
    }

    // 데이터 새로고침 핸들러
    const handleRefresh = () => {
        console.log("🔄 수동 새로고침 시작")
        fetchSalesHistory()
    }

    // 모달 닫기 함수
    const closeModal = () => {
        setIsModalOpen(false)
        setSelectedOrder(null)
    }

    // 모달 열기 함수
    const openModal = (order) => {
        setSelectedOrder(order)
        setIsModalOpen(true)
    }

    return (
        <div className="sales-history-container">
            <div className="page-header">
                <h2 className="page-title">판매 내역</h2>
                <button className="refresh-button" onClick={handleRefresh}>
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
                        <polyline points="23 4 23 10 17 10"></polyline>
                        <polyline points="1 20 1 14 7 14"></polyline>
                        <path d="m3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
                    </svg>
                    새로고침
                </button>
            </div>

            {/* 통계 카드 */}
            <div className="sales-stats">
                <div className="stat-card">
                    <div className="stat-value">{stats.totalOrders.toLocaleString()}</div>
                    <div className="stat-label">총 주문건수</div>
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
            <div className="search-filter-container">
                <div className="search-input-wrapper">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="상품명, 주문번호, 고객명 검색"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <svg
                        className="search-icon"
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
                </div>

                <div className="filter-controls">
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
                        <option value="결제대기">결제대기</option>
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
                    총 <span className="highlight">{filteredSales.length}</span>건의 주문이 있습니다.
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

            {/* 로딩 중일 때 */}
            {loading ? (
                <div className="sales-table-container">
                    <div className="loading-overlay">
                        <div className="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                        <p className="loading-text">판매 내역을 불러오는 중</p>
                    </div>
                </div>
            ) : error ? (
                <div className="error-container">
                    <h3>오류가 발생했습니다</h3>
                    <p>{error}</p>
                    <button className="retry-button" onClick={handleRefresh}>
                        다시 시도
                    </button>
                </div>
            ) : (
                /* 판매 내역 테이블 */
                <div className="sales-table-container">
                    <table className="sales-table">
                        <thead>
                        <tr>
                            <th>주문번호</th>
                            <th>주문일자</th>
                            <th>상품명</th>
                            <th>총 수량</th>
                            <th>주문금액</th>
                            <th>고객명</th>
                            <th>결제방법</th>
                            <th>상태</th>
                            <th>상세</th>
                        </tr>
                        </thead>
                        <tbody>
                        {currentSales.length > 0 ? (
                            currentSales.map((order) => (
                                <tr key={order.id}>
                                    <td>{order.orderNumber}</td>
                                    <td>{formatDate(order.orderDate)}</td>
                                    <td className="product-name">{order.representativeProductName}</td>
                                    <td>{order.totalItems}개</td>
                                    <td className="price-cell">{order.totalAmount.toLocaleString()}원</td>
                                    <td>{order.customerName}</td>
                                    <td>{order.paymentMethod}</td>
                                    <td>
                                        <span className={getStatusBadgeClass(order.status)}>{order.status}</span>
                                    </td>
                                    <td>
                                        <button className="detail-button" onClick={() => openModal(order)}>
                                            상세보기
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="9" className="no-sales">
                                    주문 내역이 없습니다.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* 페이지네이션 */}
            {!loading && !error && totalPages > 1 && (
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
            {isModalOpen && selectedOrder && (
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
                                <h4>주문 정보</h4>
                                <table className="detail-table">
                                    <tbody>
                                    <tr>
                                        <td>주문번호</td>
                                        <td>{selectedOrder.orderNumber}</td>
                                    </tr>
                                    <tr>
                                        <td>주문일자</td>
                                        <td>{formatDate(selectedOrder.orderDate)}</td>
                                    </tr>
                                    <tr>
                                        <td>주문상태</td>
                                        <td>
                                            <span className={getStatusBadgeClass(selectedOrder.status)}>{selectedOrder.status}</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>고객명</td>
                                        <td>{selectedOrder.customerName}</td>
                                    </tr>
                                    <tr>
                                        <td>결제방법</td>
                                        <td>{selectedOrder.paymentMethod}</td>
                                    </tr>
                                    <tr>
                                        <td>총 주문금액</td>
                                        <td className="price-cell">{selectedOrder.totalAmount.toLocaleString()}원</td>
                                    </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="product-info-section">
                                <h4>주문 상품 목록</h4>
                                <table className="detail-table">
                                    <thead>
                                    <tr>
                                        <th>상품명</th>
                                        <th>단가</th>
                                        <th>수량</th>
                                        <th>할인율</th>
                                        <th>소계</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {selectedOrder.items.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.productName}</td>
                                            <td>{item.price.toLocaleString()}원</td>
                                            <td>{item.quantity}개</td>
                                            <td>{item.discountRate}%</td>
                                            <td>{item.totalPrice.toLocaleString()}원</td>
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

export default FarmerSalesHistory
