"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import LoadingSpinner from "../../common/LoadingSpinner"
import ErrorMessage from "../../common/ErrorMessage"
import "../../../styles/components/User/MyPage/OrdersSection.css"

function OrdersSection() {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [expandedOrder, setExpandedOrder] = useState(null)

    // API 기본 URL
    const API_BASE_URL = "http://localhost:8080/api"

    // 인증 헤더 생성 함수
    const getAuthHeaders = () => {
        const token = localStorage.getItem("accessToken")
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        }
    }

    // 주문 내역 가져오기
    const fetchOrders = async () => {
        try {
            setLoading(true)

            const response = await fetch(`${API_BASE_URL}/order/history`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()
            console.log("API 응답 데이터:", data) // 데이터 구조 확인용

            // 데이터가 배열인지 확인
            if (!Array.isArray(data)) {
                console.warn("예상하지 못한 데이터 구조:", data)
                setOrders([])
                return
            }

            // API 응답 데이터 형식에 맞게 매핑
            const formattedOrders = data.map((order) => {
                // 총 주문 금액 계산 (각 아이템의 totalPrice 합계)
                const totalOrderPrice = order.items.reduce((sum, item) => sum + item.totalPrice, 0)

                return {
                    id: order.orderId,
                    date: new Date(order.orderedAt).toLocaleDateString(),
                    deliveryDate: order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : "배송일 미정",
                    deliveryTime: order.deliveryTime || "배송시간 미정",
                    status: order.status,
                    items: order.items.map((item) => ({
                        name: item.productName,
                        price: item.price,
                        quantity: item.quantity,
                        totalPrice: item.totalPrice,
                        productId: item.productId, // 실제 productId 사용
                    })),
                    totalPrice: totalOrderPrice,
                }
            })

            console.log("매핑된 주문 데이터:", formattedOrders) // 매핑 결과 확인
            setOrders(formattedOrders)
            setError(null)
        } catch (err) {
            console.error("주문 내역을 가져오는 중 오류 발생:", err)
            setError(err.message)
            setOrders([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchOrders()
    }, [])

    const toggleOrderDetails = (orderId) => {
        if (expandedOrder === orderId) {
            setExpandedOrder(null)
        } else {
            setExpandedOrder(orderId)
        }
    }

    // 주문 상태에 따른 클래스 이름 반환
    const getStatusClassName = (status) => {
        switch (status) {
            case "ORDERED":
            case "PAYMENT_COMPLETED":
                return "status-ordered"
            case "PREPARING":
                return "status-preparing"
            case "SHIPPING":
                return "status-shipping"
            case "DELIVERED":
                return "status-delivered"
            case "COMPLETED":
                return "status-completed"
            default:
                return ""
        }
    }

    // 주문 상태 한글 변환
    const getStatusInKorean = (status) => {
        switch (status) {
            case "ORDERED":
                return "주문 완료"
            case "PAYMENT_COMPLETED":
                return "결제 완료"
            case "PREPARING":
                return "상품 준비중"
            case "SHIPPING":
                return "배송중"
            case "DELIVERED":
                return "배송 완료"
            case "COMPLETED":
                return "구매 확정"
            default:
                return status
        }
    }

    return (
        <div className="orders-section">
            <h2>주문 내역</h2>
            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage message={`주문 내역을 불러올 수 없습니다: ${error}`} onRetry={fetchOrders} />
            ) : orders.length > 0 ? (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <div className="order-date">{order.date}</div>
                                <div className={`order-status ${getStatusClassName(order.status)}`}>
                                    {getStatusInKorean(order.status)}
                                </div>
                            </div>

                            <div className="order-summary" onClick={() => toggleOrderDetails(order.id)}>
                                <div className="order-summary-text">
                  <span className="order-items-preview">
                    {order.items[0]?.name || "상품명 없음"}
                      {order.items.length > 1 ? ` 외 ${order.items.length - 1}개` : ""}
                  </span>
                                    <span className="order-price">{order.totalPrice?.toLocaleString() || 0}원</span>
                                </div>
                                <div className="order-toggle">{expandedOrder === order.id ? "▲" : "▼"}</div>
                            </div>

                            {expandedOrder === order.id && (
                                <div className="order-details">
                                    <div className="delivery-info">
                                        <p>
                                            <strong>배송 예정일:</strong> {order.deliveryDate}
                                        </p>
                                        <p>
                                            <strong>배송 시간:</strong> {order.deliveryTime}
                                        </p>
                                    </div>
                                    <div className="order-items">
                                        {order.items.map((item, index) => (
                                            <div key={index} className="order-item">
                                                <div className="item-info-inline">
                                                    <span className="item-name">{item.name}</span>
                                                    <span className="item-quantity">{item.quantity}개</span>
                                                    <span className="item-price">{item.totalPrice?.toLocaleString() || 0}원</span>
                                                </div>
                                                <Link
                                                    to={`/product/${item.productId || 1}`}
                                                    className="review-link"
                                                    onClick={() => console.log(`리뷰 작성 - 상품 ID: ${item.productId}`)}
                                                >
                                                    리뷰 작성
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-icon">📦</div>
                    <p>주문 내역이 없습니다.</p>
                    <Link to="/category" className="shop-now-button">
                        쇼핑하러 가기
                    </Link>
                </div>
            )}
        </div>
    )
}

export default OrdersSection
