"use client"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import LoadingSpinner from "../../common/LoadingSpinner"
import ErrorMessage from "../../common/ErrorMessage"
import "../../../styles/components/User/MyPage/WishlistSection.css"

function WishlistSection() {
    const navigate = useNavigate()
    const [wishlist, setWishlist] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedItems, setSelectedItems] = useState({}) // 선택된 상품들
    const [quantities, setQuantities] = useState({}) // 각 상품의 수량

    // API 기본 URL
    const API_BASE_URL = "http://localhost:8080/api"

    // JWT 토큰에서 userId 추출
    const getUserIdFromToken = () => {
        try {
            const token = localStorage.getItem("accessToken")
            if (!token) return null

            const payload = JSON.parse(atob(token.split(".")[1]))
            console.log("디코딩된 토큰 페이로드:", payload)

            return payload.userId || payload.id || payload.sub || payload.user_id || payload.memberId || payload.userSeq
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

    // 찜한 상품 가져오기
    const fetchWishlist = async () => {
        try {
            setLoading(true)
            console.log("찜한 상품 목록 조회 시작")

            const token = localStorage.getItem("accessToken")
            if (!token) {
                alert("로그인이 필요합니다.")
                return
            }

            const userId = getUserIdFromToken()
            if (!userId) {
                alert("사용자 정보를 찾을 수 없습니다.")
                return
            }

            console.log("사용자 ID:", userId)

            const response = await fetch(`${API_BASE_URL}/wishlist?userId=${userId}`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            console.log("찜 목록 조회 응답 상태:", response.status)

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const wishlistData = await response.json()
            console.log("찜한 상품 목록 응답:", wishlistData)

            const formattedWishlist = wishlistData.map((wishItem) => ({
                wishlistId: wishItem.id,
                productId: wishItem.productId,
                userId: wishItem.userId,
                name: wishItem.productName || `상품 ${wishItem.productId}`,
                price: wishItem.price || 0,
                image: wishItem.imageUrl,
                farmInfo: wishItem.producerName || "생산자 정보 없음",
                origin: wishItem.origin || "원산지 정보 없음",
                likedAt: wishItem.likedAt,
            }))

            setWishlist(formattedWishlist)

            // 초기 수량을 1로 설정
            const initialQuantities = {}
            formattedWishlist.forEach((item) => {
                initialQuantities[item.productId] = 1
            })
            setQuantities(initialQuantities)

            setError(null)
        } catch (err) {
            console.error("찜한 상품을 가져오는 중 오류 발생:", err)
            setError(err.message)
            setWishlist([])
        } finally {
            setLoading(false)
        }
    }

    // 찜한 상품 삭제
    const handleRemoveFromWishlist = async (productId, userId) => {
        try {
            console.log("찜한 상품 삭제 시도 - productId:", productId, "userId:", userId)

            const token = localStorage.getItem("accessToken")
            if (!token) {
                alert("로그인이 필요합니다.")
                return
            }

            const response = await fetch(`${API_BASE_URL}/wishlist?userId=${userId}&productId=${productId}`, {
                method: "DELETE",
                headers: getAuthHeaders(),
            })

            console.log("삭제 응답 상태:", response.status)

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            alert("찜한 상품이 삭제되었습니다.")
            fetchWishlist()
        } catch (err) {
            console.error("찜한 상품 삭제 중 오류 발생:", err)
            alert("찜한 상품 삭제에 실패했습니다. 다시 시도해주세요.")
        }
    }

    // 상품 선택/해제
    const handleSelectItem = (productId) => {
        setSelectedItems((prev) => ({
            ...prev,
            [productId]: !prev[productId],
        }))
    }

    // 전체 선택/해제
    const handleSelectAll = () => {
        const allSelected = wishlist.every((item) => selectedItems[item.productId])
        const newSelectedItems = {}
        wishlist.forEach((item) => {
            newSelectedItems[item.productId] = !allSelected
        })
        setSelectedItems(newSelectedItems)
    }

    // 수량 변경
    const handleQuantityChange = (productId, change) => {
        setQuantities((prev) => ({
            ...prev,
            [productId]: Math.max(1, (prev[productId] || 1) + change),
        }))
    }

    // 선택된 상품들의 총 가격 계산
    const calculateTotalPrice = () => {
        return wishlist.reduce((total, item) => {
            if (selectedItems[item.productId]) {
                return total + item.price * (quantities[item.productId] || 1)
            }
            return total
        }, 0)
    }

    // 선택된 상품 개수
    const getSelectedCount = () => {
        return Object.values(selectedItems).filter(Boolean).length
    }

    // 결제하기
    const handleCheckout = () => {
        const selectedProducts = wishlist.filter((item) => selectedItems[item.productId])
        if (selectedProducts.length === 0) {
            alert("결제할 상품을 선택해주세요.")
            return
        }

        // 선택된 상품들과 수량 정보를 결제 페이지로 전달
        const checkoutData = selectedProducts.map((item) => ({
            productId: item.productId,
            productName: item.name,
            price: item.price,
            imageUrl: item.image,
            producerName: item.farmInfo,
            origin: item.origin,
            quantity: quantities[item.productId] || 1,
        }))

        // 결제 페이지로 이동 (state로 데이터 전달)
        navigate("/checkout", {
            state: {
                isMultipleProducts: true,
                products: checkoutData,
            },
        })
    }

    useEffect(() => {
        fetchWishlist()
    }, [])

    return (
        <div className="wishlist-section">
            <div className="wishlist-header">
                <h2>찜한 상품</h2>
                {wishlist.length > 0 && (
                    <div className="select-all">
                        <label>
                            <input
                                type="checkbox"
                                checked={wishlist.length > 0 && wishlist.every((item) => selectedItems[item.productId])}
                                onChange={handleSelectAll}
                            />
                            전체선택
                        </label>
                    </div>
                )}
            </div>

            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage message={`찜한 상품을 불러올 수 없습니다: ${error}`} onRetry={fetchWishlist} />
            ) : wishlist.length > 0 ? (
                <>
                    <div className="wishlist-grid">
                        {wishlist.map((product) => (
                            <div key={product.wishlistId} className="wishlist-item">
                                <div className="item-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={selectedItems[product.productId] || false}
                                        onChange={() => handleSelectItem(product.productId)}
                                    />
                                </div>

                                <div className="product-image">
                                    <img
                                        src={product.image || "/placeholder.svg?height=200&width=200&query=신선한%20농산물%20이미지"}
                                        alt={product.name}
                                    />
                                    <button
                                        className="remove-wishlist"
                                        onClick={() => handleRemoveFromWishlist(product.productId, product.userId)}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <line x1="18" y1="6" x2="6" y2="18"></line>
                                            <line x1="6" y1="6" x2="18" y2="18"></line>
                                        </svg>
                                    </button>
                                </div>

                                <div className="product-info">
                                    <div className="product-farm">생산자 {product.farmInfo} 농부</div>
                                    <div className="product-name">{product.name}</div>
                                    <div className="product-origin">생산지 {product.origin}</div>
                                    <div className="product-price">{product.price?.toLocaleString() || 0}원</div>

                                    <div className="quantity-controls">
                                        <button className="quantity-btn" onClick={() => handleQuantityChange(product.productId, -1)}>
                                            -
                                        </button>
                                        <span className="quantity">{quantities[product.productId] || 1}</span>
                                        <button className="quantity-btn" onClick={() => handleQuantityChange(product.productId, 1)}>
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {getSelectedCount() > 0 && (
                        <div className="checkout-section">
                            <div className="checkout-summary">
                                <div className="selected-info">선택된 상품 {getSelectedCount()}개</div>
                                <div className="total-price">총 {calculateTotalPrice().toLocaleString()}원</div>
                            </div>
                            <button className="checkout-btn" onClick={handleCheckout}>
                                선택상품 주문하기
                            </button>
                        </div>
                    )}
                </>
            ) : (
                <div className="empty-state">
                    <div className="empty-icon">❤️</div>
                    <p>찜한 상품이 없습니다.</p>
                    <Link to="/category" className="shop-now-button">
                        쇼핑하러 가기
                    </Link>
                </div>
            )}
        </div>
    )
}

export default WishlistSection
