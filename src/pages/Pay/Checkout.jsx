"use client"

import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import LoadingSpinner from "../../components/common/LoadingSpinner"
import ErrorMessage from "../../components/common/ErrorMessage"
import "../../App.css"
import "../../styles/pages/Pay/Checkout.css"

function Checkout() {
    const location = useLocation()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // URL 파라미터 또는 state에서 상품 정보 가져오기
    const searchParams = new URLSearchParams(location.search)
    const productId = searchParams.get("productId")
    const quantity = Number.parseInt(searchParams.get("quantity")) || 1
    const deliveryDate = searchParams.get("deliveryDate")
    const deliveryTime = searchParams.get("deliveryTime")

    // 장바구니에서 넘어온 여러 상품 정보
    const multipleProducts = location.state?.isMultipleProducts
    const cartProducts = location.state?.products || []

    const [productData, setProductData] = useState(null)
    const [products, setProducts] = useState([])
    const [orderInfo, setOrderInfo] = useState({
        recipientName: "",
        recipientPhone: "",
        address: "",
        detailAddress: "",
        zipCode: "",
        deliveryRequest: "",
        paymentMethod: "card",
        deliveryDate: deliveryDate || "",
        deliveryTime: deliveryTime || "",
    })

    // 상품 정보 가져오기
    useEffect(() => {
        // 장바구니에서 넘어온 경우
        if (multipleProducts && cartProducts.length > 0) {
            console.log("장바구니에서 넘어온 상품들:", cartProducts)
            setProducts(cartProducts)
            return
        }

        // 단일 상품 구매인 경우
        if (!productId) {
            setError("상품 정보가 없습니다.")
            return
        }

        const fetchProduct = async () => {
            try {
                setLoading(true)
                const response = await fetch(`http://localhost:8080/api/products/${productId}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                })

                if (!response.ok) {
                    throw new Error("상품 정보를 불러올 수 없습니다.")
                }

                const data = await response.json()
                setProductData(data)
                setProducts([
                    {
                        productId: data.productId,
                        productName: data.productName,
                        price: data.price,
                        imageUrl: data.imageUrl,
                        producerName: data.userName,
                        origin: data.origin,
                        quantity: quantity,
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

    // 배송 시간 표시 변환
    const getDeliveryTimeText = (timeValue) => {
        const timeMap = {
            morning: "아침 (07:00 ~ 11:00)",
            noon: "점심 (11:00 ~ 17:00)",
            evening: "저녁 (17:00 ~ 19:00)",
            night: "밤 (19:00 ~ 21:00)",
        }
        return timeMap[timeValue] || timeValue
    }

    // 주문 정보 입력 핸들러
    const handleInputChange = (e) => {
        const { name, value } = e.target
        setOrderInfo((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    // 주소 검색 (다음 우편번호 API 연동 가능)
    const handleAddressSearch = () => {
        alert("주소 검색 기능은 추후 구현 예정입니다.")
    }

    // 총 상품 금액 계산
    const calculateSubtotal = () => {
        return products.reduce((total, product) => {
            return total + product.price * product.quantity
        }, 0)
    }

    // 배송비 계산
    const calculateDeliveryFee = () => {
        const subtotal = calculateSubtotal()
        return subtotal >= 30000 ? 0 : 3000
    }

    // 총 결제 금액 계산
    const calculateTotal = () => {
        return calculateSubtotal() + calculateDeliveryFee()
    }

    // 결제 처리
    const handlePayment = async () => {
        // 필수 정보 검증
        if (!orderInfo.recipientName || !orderInfo.recipientPhone || !orderInfo.address) {
            alert("필수 정보를 모두 입력해주세요.")
            return
        }

        if (!orderInfo.deliveryDate || !orderInfo.deliveryTime) {
            alert("배송 날짜와 시간을 선택해주세요.")
            return
        }

        try {
            setLoading(true)

            // 여러 상품 주문 처리
            if (products.length > 1) {
                const orderData = {
                    products: products.map((product) => ({
                        productId: product.productId,
                        quantity: product.quantity,
                    })),
                    deliveryDate: orderInfo.deliveryDate,
                    deliveryTime: orderInfo.deliveryTime,
                    recipientName: orderInfo.recipientName,
                    recipientPhone: orderInfo.recipientPhone,
                    address: orderInfo.address,
                    detailAddress: orderInfo.detailAddress,
                    zipCode: orderInfo.zipCode,
                    deliveryRequest: orderInfo.deliveryRequest,
                    paymentMethod: orderInfo.paymentMethod,
                    totalAmount: calculateTotal(),
                }

                // 실제 결제 API 호출 (여러 상품)
                const response = await fetch("http://localhost:8080/api/orders/multiple", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(orderData),
                })

                if (!response.ok) {
                    throw new Error("주문 처리 중 오류가 발생했습니다.")
                }

                const result = await response.json()
                alert("주문이 완료되었습니다!")
                navigate("/order-complete", { state: { orderId: result.orderId } })
            } else {
                // 단일 상품 주문 처리
                const orderData = {
                    productId: Number.parseInt(products[0].productId),
                    quantity: products[0].quantity,
                    deliveryDate: orderInfo.deliveryDate,
                    deliveryTime: orderInfo.deliveryTime,
                    recipientName: orderInfo.recipientName,
                    recipientPhone: orderInfo.recipientPhone,
                    address: orderInfo.address,
                    detailAddress: orderInfo.detailAddress,
                    zipCode: orderInfo.zipCode,
                    deliveryRequest: orderInfo.deliveryRequest,
                    paymentMethod: orderInfo.paymentMethod,
                    totalAmount: calculateTotal(),
                }

                // 실제 결제 API 호출 (단일 상품)
                const response = await fetch("http://localhost:8080/api/orders", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(orderData),
                })

                if (!response.ok) {
                    throw new Error("주문 처리 중 오류가 발생했습니다.")
                }

                const result = await response.json()
                alert("주문이 완료되었습니다!")
                navigate("/order-complete", { state: { orderId: result.orderId } })
            }
        } catch (err) {
            alert(err.message)
        } finally {
            setLoading(false)
        }
    }

    // 배송 날짜 옵션 생성 (오늘로부터 3일 후부터 10일 후까지)
    const getDeliveryDateOptions = () => {
        const options = []
        const today = new Date()

        for (let i = 3; i <= 10; i++) {
            const date = new Date(today)
            date.setDate(today.getDate() + i)

            const year = date.getFullYear()
            const month = String(date.getMonth() + 1).padStart(2, "0")
            const day = String(date.getDate()).padStart(2, "0")
            const dayOfWeek = ["일", "월", "화", "수", "목", "금", "토"][date.getDay()]

            const formattedDate = `${month}월 ${day}일 (${dayOfWeek})`
            const dateValue = `${year}-${month}-${day}`

            options.push({ label: formattedDate, value: dateValue })
        }

        return options
    }

    // 배송 시간 옵션
    const deliveryTimeOptions = [
        { label: "아침 (07:00 ~ 11:00)", value: "morning" },
        { label: "점심 (11:00 ~ 17:00)", value: "noon" },
        { label: "저녁 (17:00 ~ 19:00)", value: "evening" },
        { label: "밤 (19:00 ~ 21:00)", value: "night" },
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

    if (products.length === 0) {
        return (
            <div className="App">
                <Header />
                <main className="checkout-main">
                    <div className="checkout-container">
                        <p>상품 정보를 찾을 수 없습니다.</p>
                    </div>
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

                    {/* 주문 상품 정보 */}
                    <div className="checkout-section">
                        <h2 className="section-title">주문 상품</h2>
                        {products.map((product, index) => (
                            <div key={index} className="order-product">
                                <div className="product-image">
                                    <img src={product.imageUrl || "/placeholder.svg?height=100&width=100"} alt={product.productName} />
                                </div>
                                <div className="product-info">
                                    <h3 className="product-name">{product.productName}</h3>
                                    <p className="product-price">개당 {product.price.toLocaleString()}원</p>
                                    <p className="product-quantity">수량: {product.quantity}개</p>
                                    <p className="product-total">총 상품 가격: {(product.price * product.quantity).toLocaleString()}원</p>
                                    <p className="product-farmer">생산자: {product.producerName} 농부</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* 배송 정보 */}
                    <div className="checkout-section">
                        <h2 className="section-title">배송 정보</h2>
                        <div className="delivery-info">
                            <div className="form-group">
                                <label htmlFor="deliveryDate">배송 날짜 *</label>
                                <select
                                    id="deliveryDate"
                                    name="deliveryDate"
                                    value={orderInfo.deliveryDate}
                                    onChange={handleInputChange}
                                    className="delivery-select"
                                    required
                                >
                                    <option value="">배송 날짜를 선택해주세요</option>
                                    {getDeliveryDateOptions().map((option, index) => (
                                        <option key={index} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="deliveryTime">배송 시간 *</label>
                                <select
                                    id="deliveryTime"
                                    name="deliveryTime"
                                    value={orderInfo.deliveryTime}
                                    onChange={handleInputChange}
                                    className="delivery-select"
                                    required
                                >
                                    <option value="">배송 시간을 선택해주세요</option>
                                    {deliveryTimeOptions.map((option, index) => (
                                        <option key={index} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* 주문자 정보 */}
                    <div className="checkout-section">
                        <h2 className="section-title">주문자 정보</h2>
                        <div className="form-group">
                            <label htmlFor="recipientName">받는 사람 *</label>
                            <input
                                type="text"
                                id="recipientName"
                                name="recipientName"
                                value={orderInfo.recipientName}
                                onChange={handleInputChange}
                                placeholder="받는 사람 이름을 입력하세요"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="recipientPhone">연락처 *</label>
                            <input
                                type="tel"
                                id="recipientPhone"
                                name="recipientPhone"
                                value={orderInfo.recipientPhone}
                                onChange={handleInputChange}
                                placeholder="연락처를 입력하세요"
                                required
                            />
                        </div>
                    </div>

                    {/* 배송지 정보 */}
                    <div className="checkout-section">
                        <h2 className="section-title">배송지 정보</h2>
                        <div className="form-group">
                            <label htmlFor="zipCode">우편번호</label>
                            <div className="address-search">
                                <input
                                    type="text"
                                    id="zipCode"
                                    name="zipCode"
                                    value={orderInfo.zipCode}
                                    onChange={handleInputChange}
                                    placeholder="우편번호"
                                    readOnly
                                />
                                <button type="button" onClick={handleAddressSearch} className="address-search-btn">
                                    주소 검색
                                </button>
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="address">주소 *</label>
                            <input
                                type="text"
                                id="address"
                                name="address"
                                value={orderInfo.address}
                                onChange={handleInputChange}
                                placeholder="주소를 입력하세요"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="detailAddress">상세주소</label>
                            <input
                                type="text"
                                id="detailAddress"
                                name="detailAddress"
                                value={orderInfo.detailAddress}
                                onChange={handleInputChange}
                                placeholder="상세주소를 입력하세요"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="deliveryRequest">배송 요청사항</label>
                            <textarea
                                id="deliveryRequest"
                                name="deliveryRequest"
                                value={orderInfo.deliveryRequest}
                                onChange={handleInputChange}
                                placeholder="배송 시 요청사항을 입력하세요"
                                rows="3"
                            />
                        </div>
                    </div>

                    {/* 결제 방법 */}
                    <div className="checkout-section">
                        <h2 className="section-title">결제 방법</h2>
                        <div className="payment-methods">
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="card"
                                    checked={orderInfo.paymentMethod === "card"}
                                    onChange={handleInputChange}
                                />
                                <span>신용카드</span>
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="bank"
                                    checked={orderInfo.paymentMethod === "bank"}
                                    onChange={handleInputChange}
                                />
                                <span>무통장입금</span>
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="kakao"
                                    checked={orderInfo.paymentMethod === "kakao"}
                                    onChange={handleInputChange}
                                />
                                <span>카카오페이</span>
                            </label>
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
                        <button className="payment-btn" onClick={handlePayment} disabled={loading}>
                            {loading ? "처리 중..." : `${calculateTotal().toLocaleString()}원 결제하기`}
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Checkout
