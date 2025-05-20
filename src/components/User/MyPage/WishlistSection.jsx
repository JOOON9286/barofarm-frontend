"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import LoadingSpinner from "../../common/LoadingSpinner"
import ErrorMessage from "../../common/ErrorMessage"
import "../../../styles/components/User/MyPage/WishlistSection.css"

function WishlistSection() {
    const [wishlist, setWishlist] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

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

    // 찜한 상품 가져오기
    const fetchWishlist = async () => {
        try {
            setLoading(true)

            const response = await fetch(`${API_BASE_URL}/wishlist`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()

            // API 응답 데이터 형식에 맞게 매핑
            const formattedWishlist = data.map((item) => ({
                id: item.id,
                name: item.productName,
                price: item.price,
                image: item.imageUrl,
                farmInfo: item.farmName,
            }))

            setWishlist(formattedWishlist)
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
    const handleRemoveFromWishlist = async (productId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/wishlist/${productId}`, {
                method: "DELETE",
                headers: getAuthHeaders(),
            })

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

    // 장바구니에 추가
    const handleAddToCart = async (productId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/cart/items`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    productId,
                    quantity: 1,
                }),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            alert("상품이 장바구니에 추가되었습니다.")
        } catch (err) {
            console.error("장바구니 추가 중 오류 발생:", err)
            alert("장바구니 추가에 실패했습니다. 다시 시도해주세요.")
        }
    }

    useEffect(() => {
        fetchWishlist()
    }, [])

    return (
        <div className="wishlist-section">
            <h2>찜한 상품</h2>
            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage message={`찜한 상품을 불러올 수 없습니다: ${error}`} onRetry={fetchWishlist} />
            ) : wishlist.length > 0 ? (
                <div className="wishlist-grid">
                    {wishlist.map((product) => (
                        <div key={product.id} className="wishlist-item">
                            <div className="product-image">
                                <img
                                    src={product.image || "/placeholder.svg?height=250&width=250&query=신선한%20농산물%20이미지"}
                                    alt={product.name}
                                />
                                <button className="remove-wishlist" onClick={() => handleRemoveFromWishlist(product.id)}>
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
                                <div className="product-farm">{product.farmInfo}</div>
                                <div className="product-name">{product.name}</div>
                                <div className="product-price">{product.price?.toLocaleString() || 0}원</div>
                            </div>
                            <button className="add-to-cart" onClick={() => handleAddToCart(product.id)}>
                                장바구니 담기
                            </button>
                        </div>
                    ))}
                </div>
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
