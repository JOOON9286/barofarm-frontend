"use client"

import { useState, useEffect } from "react"
import "../../styles/components/sections/ProductList.css"

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [visibleProducts, setVisibleProducts] = useState(6)
    const [hoveredProduct, setHoveredProduct] = useState(null)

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

    const handleAddToCart = (e, productId) => {
        e.stopPropagation()
        console.log(`상품 ID ${productId}를 장바구니에 추가했습니다.`)
        // 실제로는 장바구니에 추가하는 로직 구현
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
                                    {hoveredProduct === product.productId && (
                                        <button className="simple-cart-button" onClick={(e) => handleAddToCart(e, product.productId)}>
                                            <span className="cart-icon">🛒</span> 담기
                                        </button>
                                    )}
                                </div>
                                <div className="simple-product-info">
                                    <div className="simple-product-producer">생산자 {product.userName || "농부"} 농부</div>
                                    <div className="simple-product-name">{product.productName}</div>
                                    <div className="simple-product-farm">생산지 {product.origin}</div>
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
