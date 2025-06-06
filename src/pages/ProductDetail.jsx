    "use client"

    import Cookies from "js-cookie"
    import { useState, useEffect } from "react"
    import { useParams } from "react-router-dom"
    import Header from "../components/layout/Header"
    import Footer from "../components/layout/Footer"
    import LoadingSpinner from "../components/common/LoadingSpinner"
    import ErrorMessage from "../components/common/ErrorMessage"
    import "../App.css"
    import "../styles/pages/ProductDetail.css"


    function ProductDetail() {
        const { id } = useParams()
        const [productData, setProductData] = useState(null)
        const [loading, setLoading] = useState(true)
        const [error, setError] = useState(null)
        const [quantity, setQuantity] = useState(1)
        const [activeTab, setActiveTab] = useState("description")
        const [selectedDeliveryDate, setSelectedDeliveryDate] = useState("")
        const [selectedDeliveryTime, setSelectedDeliveryTime] = useState("")

        // 백엔드에서 상품 데이터 가져오기
        useEffect(() => {
            const fetchProduct = async () => {
                try {
                    setLoading(true)
                    console.log(`API 호출: http://localhost:8080/api/products/${id}`)

                    const response = await fetch(`http://localhost:8080/api/products/${id}`, {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        credentials: "include", // 세션 쿠키 포함
                    })

                    console.log("응답 상태:", response.status)
                    console.log("응답 헤더:", response.headers)

                    if (!response.ok) {
                        const errorText = await response.text()
                        console.log("에러 응답 내용:", errorText)
                        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`)
                    }

                    const data = await response.json()
                    console.log("상품 데이터:", data)
                    setProductData(data)
                } catch (err) {
                    console.error("상품 데이터 로딩 오류:", err)
                    setError(`상품 정보를 불러오는데 실패했습니다. (${err.message})`)
                } finally {
                    setLoading(false)
                }
            }

            if (id) {
                fetchProduct()
            }
        }, [id])

        // 상품 상세 정보 (백엔드 데이터 또는 기본값)
        const product = productData
            ? {
                id: productData.productId,
                name: productData.productName,
                price: productData.price,
                origin: productData.origin,
                farmer: {
                    name: productData.userName || "농부",
                    experience: "15년",
                    farmName: "농장",
                    description: productData.farmerDescription || "정성껏 재배합니다.",
                    image: "/farmer1.jpg",
                },
                rating: 4.8,
                reviewCount: 128,
                stock: Number.parseInt(productData.stockQuantity) || 50,
                description: productData.description || "신선한 농산물입니다.",
                image: productData.imageUrl || "/placeholder.svg?height=400&width=400",
                details: {
                    weight: productData.weight || "1kg (5-7개)",
                    storage: "냉장 보관 (0~5℃)",
                    expiry: "수령일로부터 7일 이내 섭취 권장",
                    delivery: "택배배송",
                    salesUnit: productData.salesUnit || "1팩",
                },
            }
            : null

        if (loading) {
            return (
                <div className="App">
                    <Header />
                    <main className="product-detail-main">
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
                    <main className="product-detail-main">
                        <ErrorMessage message={error} />
                    </main>
                    <Footer />
                </div>
            )
        }

        if (!product) {
            return (
                <div className="App">
                    <Header />
                    <main className="product-detail-main">
                        <div className="product-detail-container">
                            <p>상품을 찾을 수 없습니다.</p>
                        </div>
                    </main>
                    <Footer />
                </div>
            )
        }

        // 카테고리명 변환 함수
        const getCategoryDisplayName = (category) => {
            const categoryMap = {
                // 채소
                root_vegetables: "고구마/감자/당근",
                leafy_greens: "시금치/쌈채소/나물",
                cruciferous_vegetables: "브로콜리/파프리카/양배추",
                allium_vegetables: "양파/대파/마늘/배추",
                fruit_vegetables: "오이/호박/고추",
                sprouts_mushrooms: "콩나물/버섯",
                // 과일
                apple_pear: "사과/배",
                citrus: "귤/오렌지/레몬",
                berry: "딸기/블루베리/체리",
                tropical: "바나나/키위/망고",
                stone_fruit: "복숭아/자두/살구",
                melon: "참외/멜론/수박",
                grape: "포도",
                // 곡물
                rice: "쌀",
                mixed_grain: "잡곡",
                brown_rice: "현미",
                nuts: "견과류",
                // 기본값
                vegetable: "채소",
                fruit: "과일",
                grain: "곡물",
            }
            return categoryMap[category] || category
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
            { label: "아침 (07:00 ~ 11:00)", value: "아침 (07:00 ~ 11:00)" },
            { label: "점심 (11:00 ~ 17:00)", value: "점심 (11:00 ~ 17:00)" },
            { label: "저녁 (17:00 ~ 19:00)", value: "저녁 (17:00 ~ 19:00)" },
            { label: "밤 (19:00 ~ 21:00)", value: "밤 (19:00 ~ 21:00)" },
        ]

        const handleQuantityChange = (amount) => {
            const newQuantity = quantity + amount
            if (newQuantity >= 1 && newQuantity <= product.stock) {
                setQuantity(newQuantity)
            }
        }

        const handleAddToCart = () => {
            if (!selectedDeliveryDate || !selectedDeliveryTime) {
                alert("배송 날짜와 시간을 선택해주세요.")
                return
            }

            if (!productData) {
                alert("상품 정보를 아직 불러오지 못했습니다.")
                return
            }

            const existingCart = Cookies.get("cart")
            let cart = existingCart ? JSON.parse(existingCart) : []

            const index = cart.findIndex(item =>
                item.productId === productData.productId &&
                item.deliveryDate === selectedDeliveryDate &&
                item.deliveryTime === selectedDeliveryTime &&
                item.unit === (productData.salesUnit || "1팩")
            )

            if (index !== -1) {
                cart[index].quantity += quantity
            } else {
                const newItem = {
                    productId: productData.productId,
                    productName: productData.productName,
                    price: productData.price,
                    quantity,
                    origin: productData.origin,
                    farm: productData.farmName || "",
                    deliveryDate: selectedDeliveryDate,
                    deliveryTime: selectedDeliveryTime,
                    unit: productData.salesUnit || "1팩",
                    weight: productData.weight || "",
                    farmer: productData.userName || "생산자 정보 없음"
                    // ✅ imageUrl 제거 (base64로 인한 쿠키 용량 초과 방지)
                }

                cart.push(newItem)
            }

            Cookies.set("cart", JSON.stringify(cart), {
                expires: 1 / 24,
                path: "/",
                sameSite: "Lax",
                secure: false
            })

            console.log("🧩 최종 cart 저장:", cart)
            alert(`${productData.productName} ${quantity}개가 장바구니에 추가되었습니다.`)
        }



        const handleBuyNow = () => {
            if (!selectedDeliveryDate || !selectedDeliveryTime) {
                alert("배송 날짜와 시간을 선택해주세요.")
                return
            }
            alert(
                `${product.name} ${quantity}개 구매를 진행합니다.\n배송 날짜: ${selectedDeliveryDate}\n배송 시간: ${selectedDeliveryTime}`,
            )
        }

        return (
            <div className="App">
                <Header />
                <main className="product-detail-main">
                    <div className="product-detail-container">
                        {/* 상품 기본 정보 섹션 */}
                        <div className="product-main-section">
                            {/* 상품 이미지 영역 */}
                            <div className="product-image-section">
                                <div className="main-image-container">
                                    <img src={product.image || "/placeholder.svg"} alt={product.name} className="main-product-image" />
                                </div>
                            </div>

                            {/* 상품 정보 영역 */}
                            <div className="product-info-section">
                                <div className="product-category">{getCategoryDisplayName(product.category)}</div>
                                <h1 className="product-title">{product.name}</h1>

                                <div className="product-rating-container">
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}>
                          ★
                        </span>
                                        ))}
                                    </div>
                                    <span className="rating-text">
                      {product.rating} ({product.reviewCount}개 후기)
                    </span>
                                </div>

                                <div className="price-container">
                                    <div className="current-price">{product.price.toLocaleString()}원</div>
                                </div>

                                {/* 농부 정보 섹션 */}
                                <div className="farmer-info-section">
                                    <div className="farmer-info-header">
                                        <img
                                            src={product.farmer.image || "/placeholder.svg?height=60&width=60"}
                                            alt={product.farmer.name}
                                            className="farmer-image"
                                        />
                                        <div className="farmer-details">
                                            <h3 className="farmer-name">{product.farmer.name} 농부</h3>
                                            {/* 농장 | 경력 15년 부분 삭제 */}
                                        </div>
                                    </div>
                                    <p className="farmer-description">{product.farmer.description}</p>
                                </div>

                                <div className="product-details-table">
                                    <div className="detail-row">
                                        <div className="detail-label">원산지</div>
                                        <div className="detail-value">{product.origin}</div>
                                    </div>
                                    <div className="detail-row">
                                        <div className="detail-label">배송방법</div>
                                        <div className="detail-value">택배배송</div>
                                    </div>
                                    <div className="detail-row">
                                        <div className="detail-label">배송비</div>
                                        <div className="detail-value">3,000원 (30,000원 이상 구매 시 무료)</div>
                                    </div>
                                    <div className="detail-row">
                                        <div className="detail-label">판매단위</div>
                                        <div className="detail-value">{productData.salesUnit}</div>
                                    </div>
                                    <div className="detail-row">
                                        <div className="detail-label">중량/용량</div>
                                        <div className="detail-value">{product.details.weight}</div>
                                    </div>
                                </div>

                                {/* 배송 날짜 및 시간 선택 */}
                                <div className="delivery-selection">
                                    <h3 className="delivery-title">배송 날짜/시간 선택</h3>

                                    <div className="detail-row">
                                        <div className="detail-label">배송 날짜</div>
                                        <div className="detail-value">
                                            <select
                                                className="delivery-select"
                                                value={selectedDeliveryDate}
                                                onChange={(e) => setSelectedDeliveryDate(e.target.value)}
                                            >
                                                <option value="">배송 날짜를 선택해주세요</option>
                                                {getDeliveryDateOptions().map((option, index) => (
                                                    <option key={index} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="detail-row">
                                        <div className="detail-label">배송 시간</div>
                                        <div className="detail-value">
                                            <select
                                                className="delivery-select"
                                                value={selectedDeliveryTime}
                                                onChange={(e) => setSelectedDeliveryTime(e.target.value)}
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

                                <div className="quantity-section">
                                    <div className="quantity-label">수량</div>
                                    <div className="quantity-control">
                                        <button onClick={() => handleQuantityChange(-1)} className="quantity-btn">
                                            -
                                        </button>
                                        <input type="text" value={quantity} readOnly className="quantity-input" />
                                        <button onClick={() => handleQuantityChange(1)} className="quantity-btn">
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="total-price-section">
                                    <div className="total-price-label">총 상품금액</div>
                                    <div className="total-price-value">{(product.price * quantity).toLocaleString()}원</div>
                                </div>

                                <div className="product-actions">
                                    <button className="cart-button" onClick={handleAddToCart}>
                                        장바구니 담기
                                    </button>
                                    <button className="buy-button" onClick={handleBuyNow}>
                                        바로 구매하기
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* 상품 상세 정보 탭 */}
                        <div className="product-tabs-section">
                            <div className="product-tabs">
                                <button
                                    onClick={() => setActiveTab("description")}
                                    className={`tab-button ${activeTab === "description" ? "active" : ""}`}
                                >
                                    상품 설명
                                </button>
                                <button
                                    onClick={() => setActiveTab("details")}
                                    className={`tab-button ${activeTab === "details" ? "active" : ""}`}
                                >
                                    상세 정보
                                </button>
                                <button
                                    onClick={() => setActiveTab("reviews")}
                                    className={`tab-button ${activeTab === "reviews" ? "active" : ""}`}
                                >
                                    후기 ({product.reviewCount})
                                </button>
                                <button
                                    onClick={() => setActiveTab("inquiry")}
                                    className={`tab-button ${activeTab === "inquiry" ? "active" : ""}`}
                                >
                                    문의
                                </button>
                            </div>

                            <div className="tab-content">
                                {activeTab === "description" && (
                                    <div className="description-content">
                                        <div className="farmer-profile">
                                            <div className="farmer-profile-header">
                                                <img
                                                    src={product.farmer.image || "/placeholder.svg?height=60&width=60"}
                                                    alt={product.farmer.name}
                                                    className="farmer-profile-image"
                                                />
                                                <div className="farmer-profile-info">
                                                    <h3>
                                                        {product.farmer.name} 농부의 {product.name}
                                                    </h3>
                                                    {/* 농장 | 경력 15년 부분 삭제 */}
                                                </div>
                                            </div>
                                            <p className="farmer-profile-description">{product.farmer.description}</p>
                                        </div>
                                        <p className="product-description">{product.description}</p>
                                        <img src="/placeholder.svg?height=600&width=1000" alt="상품 상세 이미지" className="detail-image" />
                                    </div>
                                )}

                                {activeTab === "details" && (
                                    <div className="details-content">
                                        <h3 className="content-title">상품 정보</h3>
                                        <div className="info-table">
                                            <div className="info-row">
                                                <div className="info-label">품목</div>
                                                <div className="info-value">{product.name}</div>
                                            </div>
                                            <div className="info-row">
                                                <div className="info-label">원산지</div>
                                                <div className="info-value">{product.origin}</div>
                                            </div>
                                            <div className="info-row">
                                                <div className="info-label">생산자</div>
                                                <div className="info-value">{product.farmer.name} 농부</div>
                                            </div>
                                            <div className="info-row">
                                                <div className="info-label">중량/용량</div>
                                                <div className="info-value">{product.details.weight}</div>
                                            </div>
                                            <div className="info-row">
                                                <div className="info-label">보관방법</div>
                                                <div className="info-value">{product.details.storage}</div>
                                            </div>
                                            <div className="info-row">
                                                <div className="info-label">유통기한</div>
                                                <div className="info-value">{product.details.expiry}</div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === "reviews" && (
                                    <div className="reviews-content">
                                        <div className="reviews-header">
                                            <div className="reviews-summary">
                                                <h3 className="content-title">구매 후기 ({product.reviewCount})</h3>
                                                <div className="rating-summary">
                                                    <div className="stars">
                                                        {[...Array(5)].map((_, i) => (
                                                            <span key={i} className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}>
                                  ★
                                </span>
                                                        ))}
                                                    </div>
                                                    <span className="rating-average">{product.rating}</span>
                                                </div>
                                            </div>
                                            <button className="write-review-button">후기 작성하기</button>
                                        </div>

                                        <div className="reviews-list">
                                            {[1, 2, 3].map((reviewId) => (
                                                <div key={reviewId} className="review-item">
                                                    <div className="review-header">
                                                        <div className="review-rating">
                                                            <div className="stars">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <span key={i} className="star filled">
                                      ★
                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div className="review-meta">
                                                            <span className="review-author">홍길동</span>
                                                            <span className="review-date">2023.06.15</span>
                                                            <span className="review-verified">구매 확인</span>
                                                        </div>
                                                    </div>
                                                    <p className="review-text">
                                                        정말 신선하고 맛있어요! 아삭아삭한 식감이 좋고 단맛도 적당해서 샐러드로 먹기 좋았습니다.
                                                        배송도 빠르고 포장도 꼼꼼하게 잘 되어 있었어요. 다음에도 구매할 예정입니다.
                                                    </p>
                                                    <div className="review-images">
                                                        <img src="/placeholder.svg?height=100&width=100" alt="리뷰 이미지" className="review-image" />
                                                        <img src="/placeholder.svg?height=100&width=100" alt="리뷰 이미지" className="review-image" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {activeTab === "inquiry" && (
                                    <div className="inquiry-content">
                                        <div className="inquiry-header">
                                            <h3 className="content-title">상품 문의</h3>
                                            <button className="write-inquiry-button">문의하기</button>
                                        </div>
                                        <div className="no-inquiry-message">등록된 문의가 없습니다.</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        )
    }

    export default ProductDetail
