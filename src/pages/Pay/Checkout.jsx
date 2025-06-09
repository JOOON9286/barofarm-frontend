"use client"

import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import LoadingSpinner from "../../components/common/LoadingSpinner"
import ErrorMessage from "../../components/common/ErrorMessage"
import "../../App.css"
import "../../styles/pages/Pay/Checkout.css"

//결제창 관련
function Checkout() {
    const location = useLocation()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [userId, setUserId] = useState(null)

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
        paymentMethod: "CARD",
        deliveryDate: deliveryDate || "",
        deliveryTime: deliveryTime || "",
    })

    // 장바구니 비우기 함수
    const clearCart = () => {
        console.log("장바구니 비우기 실행")
        try {
            // 로컬 스토리지에서 장바구니 데이터 삭제
            localStorage.removeItem("barofarm_local_cart")

            console.log("barofarm_local_cart 삭제 완료")
            console.log("장바구니 비우기 성공")
        } catch (err) {
            console.error("장바구니 비우기 실패:", err)
        }
    }

    // JWT 토큰 디코딩 함수
    const decodeToken = (token) => {
        try {
            const base64Url = token.split(".")[1]
            const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/")
            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split("")
                    .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                    .join(""),
            )
            return JSON.parse(jsonPayload)
        } catch (error) {
            console.error("토큰 디코딩 오류:", error)
            return null
        }
    }

    // 인증 헤더 생성 함수
    const getAuthHeaders = () => {
        const token = localStorage.getItem("accessToken")
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        }
    }

    // 토큰에서 사용자 ID 추출
    useEffect(() => {
        const token = localStorage.getItem("accessToken")

        if (!token) {
            alert("로그인이 필요합니다.")
            navigate("/login")
            return
        }

        const decodedToken = decodeToken(token)
        if (!decodedToken) {
            alert("유효하지 않은 토큰입니다. 다시 로그인해주세요.")
            localStorage.removeItem("accessToken")
            navigate("/login")
            return
        }

        // 토큰 만료 확인 (여유시간 5분 추가)
        const currentTime = Date.now() / 1000
        const bufferTime = 5 * 60 // 5분
        if (decodedToken.exp < currentTime + bufferTime) {
            console.log("토큰이 곧 만료되거나 이미 만료되었습니다.")
            // 토큰이 곧 만료될 예정이면 경고만 하고 계속 진행
            if (decodedToken.exp < currentTime) {
                alert("로그인이 만료되었습니다. 다시 로그인해주세요.")
                localStorage.removeItem("accessToken")
                navigate("/login")
                return
            }
        }

        // 사용자 ID 추출 (토큰 구조에 따라 필드명이 다를 수 있음)
        const userIdFromToken = decodedToken.userId || decodedToken.sub || decodedToken.id
        console.log("토큰에서 추출한 사용자 ID:", userIdFromToken)
        console.log("토큰 정보:", decodedToken)

        setUserId(userIdFromToken)
    }, [navigate])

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

    // 기본 배송지 정보 가져오기
    useEffect(() => {
        const fetchDefaultAddress = async () => {
            try {
                const token = localStorage.getItem("accessToken")

                // 토큰이 없으면 기본 배송지 조회하지 않음
                if (!token || !userId) {
                    console.log("로그인되지 않은 사용자이거나 사용자 ID가 없습니다.")
                    return
                }

                const response = await fetch("http://localhost:8080/api/users/me/addresses", {
                    method: "GET",
                    headers: getAuthHeaders(),
                })

                if (response.ok) {
                    const data = await response.json()
                    console.log("배송지 API 응답:", data)

                    // API 응답 데이터 형식에 맞게 처리
                    const addressesArray = Array.isArray(data) ? data : data.content || data.addresses || []
                    const defaultAddress = addressesArray.find((addr) => addr.isDefault)

                    if (defaultAddress) {
                        console.log("기본 배송지 찾음:", defaultAddress)
                        setOrderInfo((prev) => ({
                            ...prev,
                            recipientName: defaultAddress.recipientName || "",
                            recipientPhone: defaultAddress.recipientPhone || "",
                            address: `${defaultAddress.streetAddress || ""} ${defaultAddress.detailAddress || ""}`.trim(),
                            detailAddress: defaultAddress.detailAddress || "",
                            zipCode: defaultAddress.zipCode || "",
                        }))
                    } else {
                        console.log("기본 배송지가 설정되지 않았습니다.")
                    }
                } else if (response.status === 403) {
                    console.log("인증 오류: 토큰이 유효하지 않습니다.")
                } else {
                    console.log("배송지 정보를 불러올 수 없습니다.")
                }
            } catch (err) {
                console.log("기본 배송지 정보를 불러오는 중 오류:", err)
            }
        }

        // 사용자 ID가 있을 때만 배송지 정보 조회
        if (userId) {
            fetchDefaultAddress()
        }
    }, [userId])

    // 배송 시간 표시 변환
    const getDeliveryTimeText = (timeValue) => {
        const timeMap = {
            morning: "오전 7시~11시",
            noon: "오후 11시~17시",
            evening: "오후 17시~19시",
            night: "오후 19시~21시",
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
        // 사용자 ID 확인
        if (!userId) {
            alert("사용자 정보를 확인할 수 없습니다. 다시 로그인해주세요.")
            navigate("/login")
            return
        }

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

            // 결제 전 토큰 재확인
            const token = localStorage.getItem("accessToken")
            if (!token) {
                alert("로그인 세션이 만료되었습니다. 다시 로그인해주세요.")
                navigate("/login")
                return
            }

            // 총 금액 계산
            const totalAmount = calculateTotal()

            // 백엔드 API 스펙에 맞게 데이터 구성
            const checkoutData = {
                deliveryDate: orderInfo.deliveryDate,
                deliveryTime: getDeliveryTimeText(orderInfo.deliveryTime),
                receiverName: orderInfo.recipientName,
                receiverPhone: orderInfo.recipientPhone,
                zipcode: orderInfo.zipCode,
                address: orderInfo.address,
                addressDetail: orderInfo.detailAddress,
                deliveryRequest: orderInfo.deliveryRequest,
                paymentMethod: orderInfo.paymentMethod,
                totalAmount: totalAmount, // 총 결제 금액 추가
            }

            // 상품 정보 추가 (백엔드 요구사항에 따라 추가 필요)
            if (products.length > 1) {
                checkoutData.products = products.map((product) => ({
                    productId: product.productId,
                    quantity: product.quantity,
                }))
            } else if (products.length === 1) {
                checkoutData.productId = products[0].productId
                checkoutData.quantity = products[0].quantity
            }

            console.log("결제 요청 데이터:", checkoutData)
            console.log("사용자 ID:", userId)
            console.log("총 결제 금액:", totalAmount)

            // 결제 API 호출
            const response = await fetch("http://localhost:8080/api/order/checkout", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`, // 토큰을 직접 사용
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(checkoutData),
            })

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}))
                console.error("결제 API 오류:", errorData)
                throw new Error(errorData.message || "주문 처리 중 오류가 발생했습니다.")
            }

            // 결제 성공 시에만 실행
            const result = await response.json()
            console.log("결제 성공:", result)

            // 결제가 성공적으로 완료된 후에만 장바구니 비우기
            clearCart()

            alert("주문이 완료되었습니다!")

            // 메인 화면으로 이동
            navigate("/", {
                state: {
                    orderCompleted: true,
                    orderId: result.orderId || result.id,
                    totalAmount: totalAmount,
                },
            })
        } catch (err) {
            console.error("결제 오류:", err)
            alert(err.message || "결제 처리 중 오류가 발생했습니다.")
            // 에러 발생 시에는 장바구니를 삭제하지 않음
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
        { label: "오전 7시~11시", value: "morning" },
        { label: "오후 11시~17시", value: "noon" },
        { label: "오후 17시~19시", value: "evening" },
        { label: "오후 19시~21시", value: "night" },
    ]

    // 사용자 ID가 로드되지 않았으면 로딩 표시
    if (!userId && !error) {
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
                                    value="CARD"
                                    checked={orderInfo.paymentMethod === "CARD"}
                                    onChange={handleInputChange}
                                />
                                <span>신용카드</span>
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="BANK"
                                    checked={orderInfo.paymentMethod === "BANK"}
                                    onChange={handleInputChange}
                                />
                                <span>무통장입금</span>
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="KAKAO"
                                    checked={orderInfo.paymentMethod === "KAKAO"}
                                    onChange={handleInputChange}
                                />
                                <span>카카오페이</span>
                            </label>
                            <label className="payment-option">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="TOSS"
                                    checked={orderInfo.paymentMethod === "TOSS"}
                                    onChange={handleInputChange}
                                />
                                <span>토스페이</span>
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
