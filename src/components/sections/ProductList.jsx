"use client"

import { useState, useEffect } from "react"
import "../../styles/components/sections/ProductList.css"
import { addToLocalCart } from "../../utils/cartUtils"

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [visibleProducts, setVisibleProducts] = useState(6)
    const [hoveredProduct, setHoveredProduct] = useState(null)
    const [userId, setUserId] = useState(null)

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

    // 상품 데이터 가져오기 (백엔드 API 호출)
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true)
            setError(null)
            try {
                const response = await fetch("http://localhost:8080/api/products", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                })

                console.log("API 응답 상태:", response.status)
                console.log("API 응답 헤더:", response.headers)

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
                }

                const data = await response.json()
                console.log("받아온 상품 데이터:", data)

                // 최신 상품 순으로 정렬하고 일부만 표시
                const sortedProducts = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 12)

                setProducts(sortedProducts)
            } catch (error) {
                console.error("상품 데이터 로딩 오류:", error)
                setError(error.message)
                setProducts([]) // 에러시 빈 배열로 설정
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    const handleViewMore = () => {
        setVisibleProducts((prev) => Math.min(prev + 3, products.length))
    }

    const handleAddToWishlist = async (e, product) => {
        e.stopPropagation()

        try {
            const token = localStorage.getItem("accessToken")

            // 로그인하지 않은 경우 로컬 장바구니에 추가
            if (!token) {
                const success = addToLocalCart(product)
                if (success) {
                    alert("장바구니에 추가되었습니다!")
                    // 장바구니 개수 업데이트를 위한 이벤트 발생
                    window.dispatchEvent(new Event("storage"))
                } else {
                    alert("장바구니 추가에 실패했습니다.")
                }
                return
            }

            // 로그인한 경우 서버에 추가 (기존 로직)
            const currentUserId = userId || getUserIdFromToken()
            console.log("현재 userId:", currentUserId)

            if (!currentUserId) {
                alert("사용자 정보를 가져올 수 없습니다. 다시 로그인해주세요.")
                return
            }

            const requestData = {
                productId: product.productId,
                userId: currentUserId,
            }
            console.log("전송할 데이터:", requestData)

            const response = await fetch(`${API_BASE_URL}/wishlist`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify(requestData),
            })

            console.log("응답 상태:", response.status)

            if (!response.ok) {
                const errorText = await response.text()
                console.log("에러 응답 내용:", errorText)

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

    // handleAddToWishlist 함수 다음에 handleAddToCart 함수 추가
    const handleAddToCart = (e, product) => {
        e.stopPropagation()

        const success = addToLocalCart(product)
        if (success) {
            alert(`${product.productName}이(가) 장바구니에 추가되었습니다!`)
            // 장바구니 개수 업데이트를 위한 이벤트 발생
            window.dispatchEvent(new Event("storage"))
        } else {
            alert("장바구니 추가에 실패했습니다.")
        }
    }

    return (
        <section className="product-section">
            <div className="product-header">
                <h2>신선한 로컬푸드 농산물</h2>
                <p>지역 농부들이 정성껏 키운 제철 농산물을 만나보세요</p>
            </div>

            {loading ? (
                <div className="product-loading">
                    <div className="product-spinner"></div>
                    <p>상품을 불러오는 중입니다...</p>
                </div>
            ) : error ? (
                <div className="product-loading">
                    <p style={{ color: "red" }}>⚠️ API 연결 오류: {error}</p>
                    <p style={{ fontSize: "14px", color: "#666" }}>백엔드 서버 연결을 확인해주세요.</p>
                    <p style={{ fontSize: "12px", color: "#999" }}>
                        확인사항: 백엔드 서버가 http://localhost:8080에서 실행 중인지, CORS 설정이 되어있는지 확인해주세요.
                    </p>
                </div>
            ) : products.length === 0 ? (
                <div className="product-loading">
                    <p>등록된 상품이 없습니다.</p>
                </div>
            ) : (
                <>
                    <div className="simple-product-grid">
                        {products.slice(0, visibleProducts).map((product) => (
                            <div
                                key={product.productId}
                                className="simple-product-card"
                                onClick={() => (window.location.href = `/product/${product.productId}`)}
                                onMouseEnter={() => setHoveredProduct(product.productId)}
                                onMouseLeave={() => setHoveredProduct(null)}
                            >
                                <div className="simple-product-image">
                                    <img
                                        src={product.imageUrl || "/placeholder.svg?height=200&width=200"}
                                        alt={product.productName}
                                        onError={(e) => {
                                            e.target.src = "/placeholder.svg?height=200&width=200"
                                        }}
                                    />
                                    {/* 찜하기 버튼 완전 제거 */}
                                </div>

                                {/* 담기 버튼을 이미지 아래에 추가 */}
                                <button className="add-to-cart-button" onClick={(e) => handleAddToCart(e, product)}>
                                    <svg className="cart-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path
                                            d="M1 1H3L5 9H12L14 3H4"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <circle cx="6" cy="13" r="1" fill="currentColor" />
                                        <circle cx="11" cy="13" r="1" fill="currentColor" />
                                    </svg>
                                    담기
                                </button>
                                <div className="simple-product-info">
                                    <div className="simple-product-name">{product.productName}</div>
                                    <div className="simple-product-details">
                                        생산자 {product.userName || "농부"} • {product.origin} • 1개
                                    </div>
                                    <div className="simple-product-price">{product.price.toLocaleString()}원</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {visibleProducts < products.length && (
                        <div className="view-more">
                            <button onClick={handleViewMore}>더 많은 상품 보기</button>
                        </div>
                    )}
                </>
            )}
        </section>
    )
}

export default ProductList
