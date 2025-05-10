"use client"

import { useState, useEffect } from "react"
import "../../styles/components/sections/ProductList.css"

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [visibleProducts, setVisibleProducts] = useState(6)
    const [hoveredProduct, setHoveredProduct] = useState(null)

    // 상품 데이터 가져오기 (실제로는 API 호출)
    useEffect(() => {
        setLoading(true)

        // 더미 데이터 생성
        const dummyProducts = [
            {
                id: 1,
                name: "청경채 1kg",
                price: 19605,
                producer: "생산자",
                farmInfo: "경상북도 유기농장",
                image: "/tot.png",
            },
            {
                id: 2,
                name: "시금치 1kg",
                price: 6423,
                producer: "생산자",
                farmInfo: "경상북도 친환경농장",
                image: "/tomato.jpg",
            },
            {
                id: 3,
                name: "양상추 1kg",
                price: 15739,
                producer: "생산자",
                farmInfo: "제주도 로컬팜",
                image: "/tomato.jpg",
            },
            {
                id: 4,
                name: "당근 1kg",
                price: 19950,
                producer: "생산자",
                farmInfo: "전라남도 유기농장",
                image: "/tomato.jpg",
            },
            {
                id: 5,
                name: "감자 1kg",
                price: 7823,
                producer: "생산자",
                farmInfo: "충청남도 생산자",
                image: "/tomato.jpg",
            },
            {
                id: 6,
                name: "고구마 1kg",
                price: 19152,
                producer: "생산자",
                farmInfo: "전라남도 친환경농장",
                image: "/tomato.jpg",
            },
            {
                id: 7,
                name: "토마토 1kg",
                price: 12000,
                producer: "생산자",
                farmInfo: "경기도 로컬팜",
                image: "/tomato.jpg",
            },
            {
                id: 8,
                name: "딸기 500g",
                price: 15900,
                producer: "생산자",
                farmInfo: "충청북도 친환경농장",
                image: "/tomato.jpg",
            },
            {
                id: 9,
                name: "방울토마토 1kg",
                price: 9900,
                producer: "생산자",
                farmInfo: "강원도 유기농장",
                image: "/tomato.jpg",
            },
        ]

        // API 호출 시뮬레이션
        setTimeout(() => {
            setProducts(dummyProducts)
            setLoading(false)
        }, 500)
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
            ) : (
                <>
                    <div className="simple-product-grid">
                        {products.slice(0, visibleProducts).map((product) => (
                            <div
                                key={product.id}
                                className="simple-product-card"
                                onClick={() => (window.location.href = `/product/${product.id}`)}
                                onMouseEnter={() => setHoveredProduct(product.id)}
                                onMouseLeave={() => setHoveredProduct(null)}
                            >
                                <div className="simple-product-image">
                                    <img src={product.image || "/placeholder.svg"} alt={product.name} />
                                    {hoveredProduct === product.id && (
                                        <button className="simple-cart-button" onClick={(e) => handleAddToCart(e, product.id)}>
                                            <span className="cart-icon">🛒</span> 담기
                                        </button>
                                    )}
                                </div>
                                <div className="simple-product-info">
                                    <div className="simple-product-producer">{product.producer}</div>
                                    <div className="simple-product-name">{product.name}</div>
                                    <div className="simple-product-farm">{product.farmInfo}</div>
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
