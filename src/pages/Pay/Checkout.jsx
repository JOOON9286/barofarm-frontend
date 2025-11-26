"use client"

import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import LoadingSpinner from "../../components/common/LoadingSpinner"
import ErrorMessage from "../../components/common/ErrorMessage"
import "../../styles/pages/Pay/Checkout.css"

function Checkout() {
    const location = useLocation()
    const navigate = useNavigate()

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [userId, setUserId] = useState(null)

    const searchParams = new URLSearchParams(location.search)
    const productId = searchParams.get("productId")
    const quantity = Number(searchParams.get("quantity")) || 1
    const deliveryDate = searchParams.get("deliveryDate")
    const deliveryTime = searchParams.get("deliveryTime")

    const multipleProducts = location.state?.isMultipleProducts
    const cartProducts = location.state?.products || []
    const [products, setProducts] = useState([])

    const [orderInfo, setOrderInfo] = useState({
        recipientName: "",
        recipientPhone: "",
        address: "",
        detailAddress: "",
        zipCode: "",
        deliveryRequest: "",
        paymentMethod: "TOSS",
        deliveryDate: deliveryDate || "",
        deliveryTime: deliveryTime || "",
    })

    // JWT decode
    const decodeToken = (token) => {
        try {
            const base64Url = token.split(".")[1]
            const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
            return JSON.parse(
                decodeURIComponent(
                    atob(base64)
                        .split("")
                        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                        .join("")
                )
            )
        } catch (e) {
            return null
        }
    }

    // 인증
    useEffect(() => {
        const token = localStorage.getItem("accessToken")
        if (!token) {
            alert("로그인이 필요합니다.")
            navigate("/login")
            return
        }
        const decoded = decodeToken(token)
        if (!decoded) {
            alert("유효하지 않은 토큰입니다.")
            navigate("/login")
            return
        }
        setUserId(decoded.userId || decoded.sub || decoded.id)
    }, [navigate])

    // 상품 불러오기
    useEffect(() => {
        if (multipleProducts && cartProducts.length > 0) {
            setProducts(cartProducts)
            return
        }

        if (!productId) {
            setError("상품 정보가 없습니다.")
            return
        }

        const fetchProduct = async () => {
            try {
                setLoading(true)
                const res = await fetch(`http://localhost:8080/api/products/${productId}`)
                if (!res.ok) throw new Error("상품 정보를 불러올 수 없습니다.")
                const data = await res.json()

                setProducts([
                    {
                        productId: data.productId,
                        productName: data.productName,
                        price: data.price,
                        imageUrl: data.imageUrl,
                        producerName: data.userName,
                        origin: data.origin,
                        quantity,
                    },
                ])
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchProduct()
    }, [productId, quantity, multipleProducts, cartProducts])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setOrderInfo((prev) => ({ ...prev, [name]: value }))
    }

    const calculateSubtotal = () =>
        products.reduce((sum, p) => sum + p.price * p.quantity, 0)

    const calculateDeliveryFee = () =>
        calculateSubtotal() >= 30000 ? 0 : 3000

    const calculateTotal = () =>
        calculateSubtotal() + calculateDeliveryFee()

    // 결제 진행
    const handlePayment = async () => {
        if (!orderInfo.recipientName || !orderInfo.recipientPhone || !orderInfo.address) {
            alert("배송 정보를 입력해주세요.")
            return
        }
        if (!orderInfo.deliveryDate || !orderInfo.deliveryTime) {
            alert("배송 날짜와 시간을 선택해주세요.")
            return
        }

        try {
            setLoading(true)

            const totalAmount = calculateTotal()

            // 주문 데이터 저장
            localStorage.setItem("checkoutProducts", JSON.stringify(products))
            localStorage.setItem(
                "checkoutDelivery",
                JSON.stringify({
                    deliveryDate: orderInfo.deliveryDate,
                    deliveryTime: orderInfo.deliveryTime,
                    receiverName: orderInfo.recipientName,
                    receiverPhone: orderInfo.recipientPhone,
                    zipcode: orderInfo.zipCode,
                    address: orderInfo.address,
                    addressDetail: orderInfo.detailAddress,
                    deliveryRequest: orderInfo.deliveryRequest,
                    paymentMethod: "TOSS",
                    totalAmount,
                })
            )

            // 토스 결제 요청
            const token = localStorage.getItem("accessToken")
            const tossOrder = {
                userId,
                orderName: products.map((p) => p.productName).join(", "),
                amount: totalAmount,
            }

            const res = await fetch("http://localhost:8080/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(tossOrder),
            })

            const data = await res.json()

            if (data?.paymentUrl) {
                window.location.href = data.paymentUrl
                return
            }

            alert("결제 페이지를 불러오지 못했습니다.")
        } catch (err) {
            console.error(err)
            alert("결제 중 오류 발생")
        } finally {
            setLoading(false)
        }
    }

    const getDeliveryDateOptions = () => {
        const options = []
        const today = new Date()
        for (let i = 3; i <= 10; i++) {
            const date = new Date(today)
            date.setDate(today.getDate() + i)
            const year = date.getFullYear()
            const month = String(date.getMonth() + 1).padStart(2, "0")
            const day = String(date.getDate()).padStart(2, "0")
            const days = ["일", "월", "화", "수", "목", "금", "토"]
            options.push({
                label: `${month}월 ${day}일 (${days[date.getDay()]})`,
                value: `${year}-${month}-${day}`,
            })
        }
        return options
    }

    const deliveryTimeOptions = [
        { label: "오전 7시~11시", value: "morning" },
        { label: "오후 11시~17시", value: "noon" },
        { label: "오후 17시~19시", value: "evening" },
        { label: "오후 19시~21시", value: "night" },
    ]

    if (loading && products.length === 0) {
        return (
            <div className="App">
                <Header />
                <main className="checkout-main">
                    <LoadingSpinner />
                </main>
                <Footer />
            </div>
        )
    }

    if (error) {
        return (
            <div className="App">
                <Header />
                <main className="checkout-main">
                    <ErrorMessage message={error} />
                </main>
                <Footer />
            </div>
        )
    }

    return (
        <div className="App">
            <Header />
            <main className="checkout-main">
                <div className="checkout-container">
                    <h1 className="checkout-title">주문/결제</h1>

                    {/* 주문 상품 */}
                    <div className="checkout-section">
                        <h2 className="section-title">주문 상품</h2>

                        {products.map((p, i) => (
                            <div key={i} className="checkout-item">
                                <div className="checkout-item-image">
                                    <img src={p.imageUrl} alt={p.productName} />
                                </div>

                                <div className="checkout-item-info">
                                    <div className="checkout-item-name">
                                        {p.productName}
                                    </div>
                                    <div className="checkout-item-price">
                                        개당 {p.price.toLocaleString()}원
                                    </div>
                                    <div className="checkout-item-meta">
                                        수량: {p.quantity}개
                                    </div>
                                    <div className="checkout-item-meta">
                                        총: {(p.price * p.quantity).toLocaleString()}원
                                    </div>
                                    <div className="checkout-item-meta">
                                        생산자: {p.producerName}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* 배송 정보 */}
                    <div className="checkout-section">
                        <h2 className="section-title">배송 정보</h2>

                        <div className="form-group">
                            <label>배송 날짜 *</label>
                            <select
                                name="deliveryDate"
                                value={orderInfo.deliveryDate}
                                onChange={handleInputChange}
                            >
                                <option value="">선택</option>
                                {getDeliveryDateOptions().map((d, idx) => (
                                    <option key={idx} value={d.value}>
                                        {d.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>배송 시간 *</label>
                            <select
                                name="deliveryTime"
                                value={orderInfo.deliveryTime}
                                onChange={handleInputChange}
                            >
                                <option value="">선택</option>
                                {deliveryTimeOptions.map((o, idx) => (
                                    <option key={idx} value={o.value}>
                                        {o.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* 주문자 정보 */}
                    <div className="checkout-section">
                        <h2 className="section-title">주문자 정보</h2>

                        <div className="form-group">
                            <label>받는 사람 *</label>
                            <input
                                name="recipientName"
                                value={orderInfo.recipientName}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>연락처 *</label>
                            <input
                                name="recipientPhone"
                                value={orderInfo.recipientPhone}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>주소 *</label>
                            <input
                                name="address"
                                value={orderInfo.address}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>상세 주소</label>
                            <input
                                name="detailAddress"
                                value={orderInfo.detailAddress}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="form-group">
                            <label>요청사항</label>
                            <textarea
                                name="deliveryRequest"
                                value={orderInfo.deliveryRequest}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    {/* 결제 방법 */}
                    <div className="checkout-section">
                        <h2 className="section-title">결제 방법</h2>

                        <div className="payment-methods">
                            {["CARD", "BANK", "KAKAO", "TOSS"].map((m) => (
                                <label key={m} className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value={m}
                                        checked={orderInfo.paymentMethod === m}
                                        onChange={handleInputChange}
                                    />
                                    {m === "TOSS"
                                        ? "토스페이"
                                        : m === "CARD"
                                            ? "신용카드"
                                            : m === "BANK"
                                                ? "무통장입금"
                                                : "카카오페이"}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 결제 금액 */}
                    <div className="checkout-section">
                        <h2 className="section-title">결제 금액</h2>

                        <div className="payment-summary">
                            <div className="summary-row">
                                <span>상품 금액</span>
                                <span>{calculateSubtotal().toLocaleString()}원</span>
                            </div>
                            <div className="summary-row">
                                <span>배송비</span>
                                <span>{calculateDeliveryFee().toLocaleString()}원</span>
                            </div>
                            <div className="summary-row total">
                                <span>총 결제 금액</span>
                                <span>{calculateTotal().toLocaleString()}원</span>
                            </div>
                        </div>
                    </div>

                    {/* 결제 버튼 */}
                    <div className="checkout-actions">
                        <button
                            className="payment-btn"
                            onClick={handlePayment}
                            disabled={loading}
                        >
                            {loading
                                ? "처리 중..."
                                : `${calculateTotal().toLocaleString()}원 결제하기`}
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Checkout