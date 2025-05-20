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

            const response = await fetch(`${API_BASE_URL}/orders`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()

            // API 응답 데이터 형식에 맞게 매핑
            const formattedOrders = data.map((order) => ({
                id: order.id,
                date: new Date(order.orderDate).toLocaleDateString(),
                status: order.status,
                items: order.orderItems.map((item) => ({
                    name: item.productName,
                    price: item.price,
                    quantity: item.quantity,
                })),
                totalPrice: order.totalAmount,
            }))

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
                                <div className="order-id">주문번호: {order.id}</div>
                                <div className={`order-status ${order.status === "배송완료" ? "completed" : ""}`}>{order.status}</div>
                            </div>

                            <div className="order-summary" onClick={() => toggleOrderDetails(order.id)}>
                                <div className="order-items-preview">
                                    {order.items[0]?.name || "상품명 없음"}
                                    {order.items.length > 1 ? ` 외 ${order.items.length - 1}개` : ""}
                                </div>
                                <div className="order-price">{order.totalPrice?.toLocaleString() || 0}원</div>
                                <div className="order-toggle">{expandedOrder === order.id ? "▲" : "▼"}</div>
                            </div>

                            {expandedOrder === order.id && (
                                <div className="order-details">
                                    <div className="order-items">
                                        {order.items.map((item, index) => (
                                            <div key={index} className="order-item">
                                                <div className="item-name">{item.name}</div>
                                                <div className="item-info">
                                                    <div className="item-quantity">{item.quantity}개</div>
                                                    <div className="item-price">{item.price?.toLocaleString() || 0}원</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="order-actions">
                                        <button className="review-button">리뷰 작성</button>
                                        <button className="reorder-button">재주문</button>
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
