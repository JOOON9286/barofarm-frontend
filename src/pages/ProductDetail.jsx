"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import LoadingSpinner from "../components/common/LoadingSpinner"
import ErrorMessage from "../components/common/ErrorMessage"
import "../App.css"
import "../styles/pages/ProductDetail.css"
import { addToLocalCart } from "../utils/cartUtils"

function ProductDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [productData, setProductData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState("description")
    const [userId, setUserId] = useState(null)
    const [reviews, setReviews] = useState([]) // 리뷰 목록
    const [averageRating, setAverageRating] = useState(0)
    const [reviewCount, setReviewCount] = useState(0)

    // 문의 모달 관련 상태
    const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false)
    const [inquiryTitle, setInquiryTitle] = useState("")
    const [inquiryContent, setInquiryContent] = useState("")
    const [isPrivate, setIsPrivate] = useState(false)
    const [inquirySubmitting, setInquirySubmitting] = useState(false)

    // 문의 목록 관련 상태
    const [inquiries, setInquiries] = useState([])
    const [inquiriesLoading, setInquiriesLoading] = useState(false)
    const [inquiriesError, setInquiriesError] = useState(null)

    // 문의 상세 보기 상태
    const [selectedInquiry, setSelectedInquiry] = useState(null)

    // 후기 모달 상태
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
    const [reviewRating, setReviewRating] = useState(0)
    const [reviewComment, setReviewComment] = useState("")
    const [reviewImages, setReviewImages] = useState([])
    const [reviewImagePreviews, setReviewImagePreviews] = useState([])
    const [reviewSubmitting, setReviewSubmitting] = useState(false)

    const [isImageModalOpen, setIsImageModalOpen] = useState(false)
    const [selectedImageUrl, setSelectedImageUrl] = useState("")

    const handleImageClick = (url) => {
        setSelectedImageUrl(url)
        setIsImageModalOpen(true)
    }

    const closeImageModal = () => {
        setSelectedImageUrl("")
        setIsImageModalOpen(false)
    }

    // API 설정
    const API_BASE_URL = "http://localhost:8080/api"

    const getAuthHeaders = () => {
        const token = localStorage.getItem("accessToken")
        return {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
        }
    }

    // JWT 토큰에서 userId 추출
    const getUserIdFromToken = () => {
        try {
            const token = localStorage.getItem("accessToken")
            if (!token) {
                console.log("토큰이 없습니다.")
                return null
            }

            // JWT 토큰은 header.payload.signature 형태
            const payload = token.split(".")[1]
            if (!payload) {
                console.log("토큰 형식이 올바르지 않습니다.")
                return null
            }

            // Base64 디코딩
            const decodedPayload = JSON.parse(atob(payload))
            console.log("디코딩된 토큰 페이로드:", decodedPayload)

            // 가능한 userId 필드들 확인
            const possibleUserIdFields = ["userId", "id", "sub", "user_id", "memberId", "userSeq"]
            for (const field of possibleUserIdFields) {
                if (decodedPayload[field]) {
                    console.log(`토큰에서 ${field} 발견:`, decodedPayload[field])
                    return decodedPayload[field]
                }
            }

            console.log("토큰에서 userId를 찾을 수 없습니다.")
            return null
        } catch (error) {
            console.error("토큰 디코딩 오류:", error)
            return null
        }
    }

    // 이름 마스킹 함수
    const maskName = (name) => {
        if (!name || name.length <= 1) return name
        if (name.length === 2) {
            return name[0] + "*"
        }
        // 3글자 이상인 경우 가운데 글자들을 *로 마스킹
        return name[0] + "*".repeat(name.length - 2) + name[name.length - 1]
    }

    const handleReviewImageChange = async (e) => {
        const files = Array.from(e.target.files)
        const previews = files.map(file => URL.createObjectURL(file))
        setReviewImagePreviews(previews)

        const uploadedUrls = []

        const token = localStorage.getItem("accessToken")
        if (!token) {
            alert("로그인이 필요합니다.")
            return
        }

        for (const file of files) {
            const formData = new FormData()
            formData.append("file", file)

            try {
                const res = await fetch(`${API_BASE_URL}/reviews/upload/image`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,

                    },
                    body: formData,
                })

                if (!res.ok) throw new Error("이미지 업로드 실패")

                const imageUrl = await res.text()
                uploadedUrls.push(imageUrl)
            } catch (err) {
                console.error("이미지 업로드 오류:", err)
                alert("이미지 업로드 실패")
            }
        }

        setReviewImages(uploadedUrls)
    }

    const handleSubmitReview = async () => {
        if (reviewRating < 1) return alert("별점을 선택해주세요.")
        if (!reviewComment.trim()) return alert("내용을 입력해주세요.")

        setReviewSubmitting(true)

        try {
            const res = await fetch(`${API_BASE_URL}/reviews`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    productId: product.id,
                    rating: reviewRating,
                    comment: reviewComment,
                    imageUrls: reviewImages,
                }),
            })

            if (!res.ok) throw new Error("후기 등록 실패")
            alert("후기 등록 완료!")

            // 초기화
            setIsReviewModalOpen(false)
            setReviewRating(0)
            setReviewComment("")
            setReviewImages([])
            setReviewImagePreviews([])

            // 새로고침
            fetchReviews && fetchReviews()
        } catch (err) {
            console.error("리뷰 등록 오류:", err)
            alert("리뷰 등록 실패")
        } finally {
            setReviewSubmitting(false)
        }
    }

    // 작성자 표시 함수
    const getAuthorDisplay = (inquiry) => {
        if (inquiry.isPrivate) {
            return "비밀글입니다. 🔒"
        }
        return inquiry.username ? maskName(inquiry.username) : "익명"
    }

    // 사용자 정보 가져오기
    useEffect(() => {
        const token = localStorage.getItem("accessToken")
        if (token) {
            const extractedUserId = getUserIdFromToken()
            if (extractedUserId) {
                setUserId(extractedUserId)
                console.log("추출된 userId:", extractedUserId)
            }
        }
    }, [])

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

    useEffect(() => {
        if (activeTab === "reviews" && id) {
            fetchReviews()
        }
    }, [activeTab, id])

    // 리뷰 목록 가져오기
    const fetchReviews = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/reviews/product/${id}`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            if (!response.ok) throw new Error("리뷰 조회 실패")

            const data = await response.json()
            console.log("리뷰 목록 불러오기 성공:", data)

            setReviews(data)
            setReviewCount(data.length) // 👉 리뷰 수
            const avg = data.length > 0 ? data.reduce((sum, r) => sum + r.rating, 0) / data.length : 0
            setAverageRating(avg.toFixed(1)) // 👉 평균 평점 소수점 1자리
        } catch (err) {
            console.error("리뷰 불러오기 오류:", err)
        }
    }


    // 상품별 문의 목록 가져오기
    const fetchInquiries = async () => {
        try {
            setInquiriesLoading(true)
            setInquiriesError(null)

            console.log(`문의 목록 API 호출: ${API_BASE_URL}/questions/product?productId=${id}`)

            const response = await fetch(`${API_BASE_URL}/questions/product?productId=${id}`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            console.log("문의 목록 응답 상태:", response.status)
            console.log("문의 목록 응답 헤더:", response.headers)

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()
            console.log("문의 목록 전체 응답 데이터:", data)
            console.log("문의 목록 배열:", data)

            // 각 문의 항목의 구조 확인
            if (data && data.length > 0) {
                console.log("첫 번째 문의 항목 구조:", data[0])
                console.log("첫 번째 문의 항목의 모든 키:", Object.keys(data[0]))
            }

            setInquiries(data)
        } catch (error) {
            console.error("문의 목록 조회 오류:", error)
            setInquiriesError("문의 목록을 불러올 수 없습니다.")
        } finally {
            setInquiriesLoading(false)
        }
    }

    // 문의 탭이 활성화될 때 문의 목록 조회
    useEffect(() => {
        if (activeTab === "inquiry" && id) {
            fetchInquiries()
        }
    }, [activeTab, id])

    // 문의 삭제
    const handleDeleteInquiry = async (questionId) => {
        if (!window.confirm("정말 이 문의를 삭제하시겠습니까?")) {
            return
        }

        try {
            const response = await fetch(`${API_BASE_URL}/questions?questionId=${questionId}`, {
                method: "DELETE",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            alert("문의가 삭제되었습니다.")
            fetchInquiries() // 목록 새로고침
        } catch (error) {
            console.error("문의 삭제 오류:", error)
            alert("문의 삭제에 실패했습니다. 다시 시도해주세요.")
        }
    }

    // 문의 제출
    const handleInquirySubmit = async () => {
        if (!inquiryTitle.trim()) {
            alert("제목을 입력해주세요.")
            return
        }
        if (!inquiryContent.trim()) {
            alert("내용을 입력해주세요.")
            return
        }

        try {
            setInquirySubmitting(true)

            const currentUserId = userId || getUserIdFromToken()
            if (!currentUserId) {
                alert("사용자 정보를 가져올 수 없습니다. 다시 로그인해주세요.")
                return
            }

            // 디버깅을 위한 상세 로그
            console.log("=== 문의 등록 디버깅 ===")
            console.log("isPrivate 체크박스 상태:", isPrivate)
            console.log("isPrivate 타입:", typeof isPrivate)
            console.log("isPrivate 값:", isPrivate)

            const inquiryData = {
                userId: currentUserId,
                productId: product.id,
                title: inquiryTitle.trim(),
                content: inquiryContent.trim(),
                isPrivate: isPrivate,
            }

            console.log("전송할 데이터:", inquiryData)
            console.log("전송할 데이터 JSON:", JSON.stringify(inquiryData))
            console.log("isPrivate 필드 타입:", typeof inquiryData.isPrivate)
            console.log("isPrivate 필드 값:", inquiryData.isPrivate)

            const response = await fetch(`${API_BASE_URL}/questions`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify(inquiryData),
            })

            console.log("응답 상태:", response.status)
            console.log("응답 Content-Type:", response.headers.get("content-type"))

            if (!response.ok) {
                const errorText = await response.text()
                console.log("에러 응답:", errorText)
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            // 응답이 JSON인지 텍스트인지 확인
            const contentType = response.headers.get("content-type")
            let responseData

            if (contentType && contentType.includes("application/json")) {
                responseData = await response.json()
                console.log("JSON 응답 데이터:", responseData)
            } else {
                responseData = await response.text()
                console.log("텍스트 응답 데이터:", responseData)
            }

            alert("문의가 등록되었습니다.")
            handleInquiryModalClose()
            fetchInquiries() // 문의 목록 새로고침
        } catch (error) {
            console.error("문의 등록 오류:", error)
            alert("문의 등록에 실패했습니다. 다시 시도해주세요.")
        } finally {
            setInquirySubmitting(false)
        }
    }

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
            rating: averageRating,
            reviewCount: reviewCount,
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

    const handleQuantityChange = (amount) => {
        const newQuantity = quantity + amount
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity)
        }
    }

    // 장바구니 담기 - 모든 사용자가 로컬 스토리지 사용
    const handleAddToCart = () => {
        try {
            const productForCart = {
                productId: product.id,
                productName: product.name,
                price: product.price,
                imageUrl: product.image,
                producerName: product.farmer.name,
                origin: product.origin,
                quantity: quantity, // 선택한 수량 추가
            }

            const success = addToLocalCart(productForCart)
            if (success) {
                alert("장바구니에 추가되었습니다!")
                // 장바구니 개수 업데이트를 위한 이벤트 발생
                window.dispatchEvent(new Event("storage"))
            } else {
                alert("장바구니 추가에 실패했습니다.")
            }
        } catch (error) {
            console.error("장바구니 담기 오류:", error)
            alert("장바구니 담기에 실패했습니다. 다시 시도해주세요.")
        }
    }

    // 찜하기 - 로그인한 사용자만 가능
    const handleAddToWishlist = async () => {
        try {
            const token = localStorage.getItem("accessToken")

            if (!token) {
                alert("찜하기는 로그인이 필요합니다.")
                return
            }

            const currentUserId = userId || getUserIdFromToken()
            if (!currentUserId) {
                alert("사용자 정보를 가져올 수 없습니다. 다시 로그인해주세요.")
                return
            }

            const requestData = {
                productId: product.id,
                userId: currentUserId,
            }

            const response = await fetch(`${API_BASE_URL}/wishlist`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify(requestData),
            })

            if (!response.ok) {
                const errorText = await response.text()
                if (response.status === 403) {
                    alert("로그인이 필요하거나 권한이 없습니다.")
                    return
                }
                throw new Error(`HTTP error! Status: ${response.status}, Message: ${errorText}`)
            }

            alert("찜 목록에 추가되었습니다!")
        } catch (error) {
            console.error("찜하기 오류:", error)
            alert("찜하기에 실패했습니다. 다시 시도해주세요.")
        }
    }

    // 문의하기 버튼 클릭 핸들러
    const handleInquiryModalOpen = () => {
        const token = localStorage.getItem("accessToken")
        if (!token) {
            alert("문의하기는 로그인이 필요합니다.")
            return
        }
        setIsInquiryModalOpen(true)
    }

    // 문의 모달 닫기
    const handleInquiryModalClose = () => {
        setIsInquiryModalOpen(false)
        setInquiryTitle("")
        setInquiryContent("")
        setIsPrivate(false)
    }

    // 날짜 포맷팅 함수
    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date
            .toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            })
            .replace(/\. /g, ".")
            .replace(/\.$/, "")
    }

    // 문의 상세 보기
    const handleInquiryClick = (inquiry) => {
        setSelectedInquiry(selectedInquiry?.id === inquiry.id ? null : inquiry)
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
                                    <div className="detail-value">{productData?.salesUnit || "1개"}</div>
                                </div>
                                <div className="detail-row">
                                    <div className="detail-label">중량/용량</div>
                                    <div className="detail-value">{product.details.weight}</div>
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
                                {userId && (
                                    <button className="wishlist-button" onClick={handleAddToWishlist}>
                                        ❤️ 찜하기
                                    </button>
                                )}
                                <button className="cart-button" onClick={handleAddToCart}>
                                    장바구니 담기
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
                                문의 ({inquiries.length})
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
                                                        <span key={i} className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}>★</span>
                                                    ))}
                                                </div>
                                                <span className="rating-average">{product.rating}</span>
                                            </div>
                                        </div>
                                        <button className="write-review-button" onClick={() => setIsReviewModalOpen(true)}>
                                            후기 작성하기
                                        </button>
                                    </div>

                                    <div className="reviews-list">
                                        {reviews.length > 0 ? (
                                            reviews.map((review) => (
                                                <div key={review.id} className="review-item">
                                                    <div className="review-header">
                                                        <div className="review-rating">
                                                            <div className="stars">
                                                                {[...Array(5)].map((_, i) => (
                                                                    <span key={i} className={`star ${i < review.rating ? "filled" : ""}`}>★</span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                        <div className="review-meta">
                                                            <span className="review-author">{maskName(review.username)}</span>
                                                            <span className="review-date">{formatDate(review.createdAt)}</span>
                                                            <span className="review-verified">구매 확인</span>
                                                        </div>
                                                    </div>
                                                    <p className="review-text">{review.comment}</p>
                                                    {review.imageUrls && review.imageUrls.length > 0 && (
                                                        <div className="review-images">
                                                            {review.imageUrls.map((url, idx) => (
                                                                <img key={idx} src={url} alt={`리뷰 이미지 ${idx + 1}`} className="review-image"
                                                                    onClick={() => handleImageClick(url)}
                                                                    style={{cursor: "pointer"}}
                                                                />

                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <p style={{ color: "#666" }}>등록된 후기가 없습니다.</p>
                                        )}
                                    </div>
                                </div>
                            )}



                            {activeTab === "inquiry" && (
                                <div className="inquiry-content">
                                    <div className="inquiry-header">
                                        <h3 className="content-title">상품 문의 ({inquiries.length})</h3>
                                        <button className="write-inquiry-button" onClick={handleInquiryModalOpen}>
                                            문의하기
                                        </button>
                                    </div>

                                    {inquiriesLoading ? (
                                        <LoadingSpinner />
                                    ) : inquiriesError ? (
                                        <div className="error-message">{inquiriesError}</div>
                                    ) : (
                                        <div className="inquiry-board">
                                            <table className="inquiry-table">
                                                <thead>
                                                <tr>
                                                    <th className="title-col">제목</th>
                                                    <th className="author-col">작성자</th>
                                                    <th className="date-col">작성일</th>
                                                    <th className="status-col">답변상태</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {inquiries.length > 0 ? (
                                                    inquiries.map((inquiry) => (
                                                        <>
                                                            <tr
                                                                key={inquiry.id}
                                                                className={`inquiry-row ${selectedInquiry?.id === inquiry.id ? "active" : ""}`}
                                                                onClick={() => handleInquiryClick(inquiry)}
                                                            >
                                                                <td className="title-col">
                                                                    {inquiry.isPrivate && <span className="lock-icon">🔒</span>}
                                                                    {inquiry.title}
                                                                </td>
                                                                <td className="author-col">{getAuthorDisplay(inquiry)}</td>
                                                                <td className="date-col">{formatDate(inquiry.createdAt)}</td>
                                                                <td className={`status-col ${inquiry.answered ? "answered" : ""}`}>
                                                                    {inquiry.answered ? "답변완료" : "답변대기"}
                                                                </td>
                                                            </tr>
                                                            {selectedInquiry?.id === inquiry.id && (
                                                                <tr className="inquiry-detail-row">
                                                                    <td colSpan="4" className="inquiry-detail">
                                                                        <div className="inquiry-content-box">
                                                                            {inquiry.isPrivate && userId !== inquiry.userId ? (
                                                                                <p className="private-message">비밀글입니다. 작성자만 확인할 수 있습니다.</p>
                                                                            ) : (
                                                                                <>
                                                                                    <div className="inquiry-question">
                                                                                        <div className="question-icon">Q</div>
                                                                                        <div className="question-content">
                                                                                            {inquiry.content}
                                                                                            {userId === inquiry.userId && (
                                                                                                <button
                                                                                                    className="delete-inquiry-btn"
                                                                                                    onClick={(e) => {
                                                                                                        e.stopPropagation()
                                                                                                        handleDeleteInquiry(inquiry.id)
                                                                                                    }}
                                                                                                >
                                                                                                    삭제
                                                                                                </button>
                                                                                            )}
                                                                                        </div>
                                                                                    </div>
                                                                                    {inquiry.answer && (
                                                                                        <div className="inquiry-answer">
                                                                                            <div className="answer-icon">A</div>
                                                                                            <div className="answer-content">
                                                                                                <div className="answer-text">{inquiry.answer}</div>
                                                                                                <div className="answer-signature">
                                                                                                    감사합니다.
                                                                                                    <br />
                                                                                                    Better Life for All. BaroFarm
                                                                                                </div>
                                                                                                {inquiry.answeredAt && (
                                                                                                    <div className="answer-date-bottom">
                                                                                                        {formatDate(inquiry.answeredAt)}
                                                                                                    </div>
                                                                                                )}
                                                                                            </div>
                                                                                        </div>
                                                                                    )}
                                                                                </>
                                                                            )}
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            )}
                                                        </>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="4" className="no-inquiry-message">
                                                            등록된 문의가 없습니다.
                                                        </td>
                                                    </tr>
                                                )}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* 문의 모달 */}
                {isInquiryModalOpen && (
                    <div className="inquiry-modal-overlay" onClick={handleInquiryModalClose}>
                        <div className="inquiry-modal" onClick={(e) => e.stopPropagation()}>
                            <div className="inquiry-modal-header">
                                <h3>상품 문의</h3>
                                <button className="inquiry-modal-close" onClick={handleInquiryModalClose}>
                                    ×
                                </button>
                            </div>

                            <div className="inquiry-modal-body">
                                <div className="inquiry-product-info">
                                    <img src={product.image || "/placeholder.svg"} alt={product.name} className="inquiry-product-image" />
                                    <div className="inquiry-product-details">
                                        <h4>{product.name}</h4>
                                        <p>{product.price.toLocaleString()}원</p>
                                    </div>
                                </div>

                                <div className="inquiry-form">
                                    <div className="form-group">
                                        <label htmlFor="inquiryTitle">제목 *</label>
                                        <input
                                            type="text"
                                            id="inquiryTitle"
                                            value={inquiryTitle}
                                            onChange={(e) => setInquiryTitle(e.target.value)}
                                            placeholder="문의 제목을 입력해주세요"
                                            maxLength={100}
                                        />
                                        <div className="char-count">{inquiryTitle.length}/100</div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="inquiryContent">내용 *</label>
                                        <textarea
                                            id="inquiryContent"
                                            value={inquiryContent}
                                            onChange={(e) => setInquiryContent(e.target.value)}
                                            placeholder="문의 내용을 입력해주세요"
                                            rows={6}
                                            maxLength={1000}
                                        />
                                        <div className="char-count">{inquiryContent.length}/1000</div>
                                    </div>

                                    <div className="form-group">
                                        <label className="checkbox-label">
                                            <input
                                                type="checkbox"
                                                checked={isPrivate}
                                                onChange={(e) => {
                                                    console.log("체크박스 변경:", e.target.checked)
                                                    setIsPrivate(e.target.checked)
                                                }}
                                            />
                                            비밀글로 작성하기
                                        </label>
                                        <p className="privacy-note">비밀글로 작성하시면 작성자와 판매자만 확인할 수 있습니다.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="inquiry-modal-footer">
                                <button className="inquiry-cancel-btn" onClick={handleInquiryModalClose} disabled={inquirySubmitting}>
                                    취소
                                </button>
                                <button className="inquiry-submit-btn" onClick={handleInquirySubmit} disabled={inquirySubmitting}>
                                    {inquirySubmitting ? "등록 중..." : "문의 등록"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
            {isReviewModalOpen && (
                <div className="review-modal-overlay" onClick={() => setIsReviewModalOpen(false)}>
                    <div className="review-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="review-modal-header">
                            <h3>후기 작성</h3>
                            <button className="review-modal-close" onClick={() => setIsReviewModalOpen(false)}>×</button>
                        </div>

                        <div className="review-modal-body">
                            <div className="form-group">
                                <label>별점 *</label>
                                <div className="star-input">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span
                                            key={star}
                                            className={star <= reviewRating ? "star filled" : "star"}
                                            onClick={() => setReviewRating(star)}
                                        >★
              </span>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>내용 *</label>
                                <textarea
                                    value={reviewComment}
                                    onChange={(e) => setReviewComment(e.target.value)}
                                    placeholder="후기 내용을 입력해주세요"
                                    rows={6}
                                />
                            </div>

                            <div className="form-group">
                                <label>사진 업로드</label>
                                <input type="file" accept="image/*" multiple onChange={handleReviewImageChange} />
                                <div className="image-preview-container">
                                    {reviewImagePreviews.map((src, idx) => (
                                        <img key={idx} src={src} alt={`리뷰 이미지 ${idx + 1}`} className="review-image-preview" />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="review-modal-footer">
                            <button className="cancel-btn" onClick={() => setIsReviewModalOpen(false)} disabled={reviewSubmitting}>
                                취소
                            </button>
                            <button className="submit-btn" onClick={handleSubmitReview} disabled={reviewSubmitting}>
                                {reviewSubmitting ? "등록 중..." : "후기 등록"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {isImageModalOpen && (
                <div className="image-modal-overlay" onClick={closeImageModal}>
                    <div className="image-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal-btn" onClick={closeImageModal}>×</button>
                        <img src={selectedImageUrl} alt="리뷰 이미지 확대" className="modal-image" />
                    </div>
                </div>
            )}
            <Footer />
        </div>
    )
}

export default ProductDetail
