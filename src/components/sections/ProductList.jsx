"use client"

import { useState } from "react"
import "../../styles/components/sections/ProductList.css"

const ProductList = () => {
    const [visibleProducts, setVisibleProducts] = useState(6)

    // 상품 데이터
    const products = [
        {
            id: 1,
            name: "토마토 한묶음",
            price: 9000,
            discount: 7,
            origin: "국내산",
            image: "/tomato.jpg",
            rating: 4.7,
            reviewCount: 214,
            badges: ["NEW"],
        },
        {
            id: 2,
            name: "GAP 장진 친환 산딸기 2종",
            price: 4900,
            discount: 40,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.8,
            reviewCount: 605,
            badges: ["GAP", "NEW"],
        },
        {
            id: 3,
            name: "무농약 대추방울토마토 2kg",
            price: 24900,
            discount: 26,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.9,
            reviewCount: 826,
            badges: ["특별할인", "무농약"],
        },
        {
            id: 4,
            name: "GAP 유럽상추 6종 500g",
            price: 9500,
            discount: 47,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.9,
            reviewCount: 999,
            badges: ["특별할인", "GAP"],
        },
        {
            id: 5,
            name: "유기농 양상추 600g",
            price: 9900,
            discount: 23,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.9,
            reviewCount: 960,
            badges: ["특별할인", "유기농"],
        },
        {
            id: 6,
            name: "유기농 고구마 3kg",
            price: 13900,
            discount: 17,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.7,
            reviewCount: 999,
            badges: ["특별할인", "유기농"],
        },
        {
            id: 7,
            name: "유기농 방울토마토 1kg",
            price: 12000,
            discount: 15,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.8,
            reviewCount: 750,
            badges: ["특별할인", "유기농"],
        },
        {
            id: 8,
            name: "친환경 딸기 500g",
            price: 15900,
            discount: 20,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.9,
            reviewCount: 820,
            badges: ["특별할인", "친환경"],
        },
        {
            id: 9,
            name: "유기농 알밤 1kg",
            price: 9900,
            discount: 10,
            origin: "국내산",
            image: "/placeholder.svg?height=200&width=200",
            rating: 4.6,
            reviewCount: 540,
            badges: ["특별할인", "유기농"],
        },
    ]

    const handleViewMore = () => {
        setVisibleProducts((prev) => Math.min(prev + 3, products.length))
    }

    // 할인가 계산 함수
    const calculateDiscountedPrice = (price, discount) => {
        return Math.round(price * (1 - discount / 100))
    }

    // 별점 렌더링 함수
    const renderStars = (rating) => {
        const stars = []
        const fullStars = Math.floor(rating)

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(
                    <span key={i} className="star filled">
                        ★
                    </span>,
                )
            } else {
                stars.push(
                    <span key={i} className="star">
                        ★
                    </span>,
                )
            }
        }

        return stars
    }

    // 인라인 스타일 정의 - CSS 충돌 방지
    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)', // 한 줄에 3개 상품
        gap: '24px',
        width: '100%'
    }

    const cardStyle = {
        backgroundColor: 'white',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        minWidth: '0',
        width: '100%'
    }

    return (
        <section className="product-section">
            <div className="product-header">
                <h2>신선한 로컬 농산물</h2>
                <p>지역 농부들이 정성껏 키운 제철 농산물을 만나보세요</p>
            </div>

            {/* 인라인 스타일 적용 */}
            <div style={gridStyle}>
                {products.slice(0, visibleProducts).map((product) => (
                    <div key={product.id} style={cardStyle}>
                        <div className="product-image">
                            <img src={product.image || "/placeholder.svg"} alt={product.name} />

                            {/* 할인 배지 */}
                            {product.discount > 0 && <span className="discount-badge">{product.discount}%</span>}

                            {/* 상품 배지 */}
                            <div className="badge-container">
                                {product.badges.map((badge, index) => {
                                    let badgeClass = "product-badge"

                                    if (badge === "NEW") badgeClass += " badge-new"
                                    if (badge === "GAP") badgeClass += " badge-gap"
                                    if (badge === "유기농") badgeClass += " badge-organic"
                                    if (badge === "무농약") badgeClass += " badge-organic"
                                    if (badge === "친환경") badgeClass += " badge-eco"
                                    if (badge === "특별할인") badgeClass += " badge-sale"

                                    return (
                                        <span key={index} className={badgeClass}>
                                            {badge}
                                        </span>
                                    )
                                })}
                            </div>
                        </div>

                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="product-origin">{product.origin}</p>

                            <div className="rating-container">
                                <div className="stars">{renderStars(product.rating)}</div>
                                <span className="review-count">
                                    {product.rating} ({product.reviewCount})
                                </span>
                            </div>

                            <div className="product-price">
                                {product.discount > 0 && <span className="original-price">{product.price.toLocaleString()}원</span>}
                                <span className="discounted-price">
                                    {calculateDiscountedPrice(product.price, product.discount).toLocaleString()}원
                                </span>
                            </div>
                        </div>

                        <button className="add-to-cart-btn">장바구니 담기</button>
                    </div>
                ))}
            </div>

            {visibleProducts < products.length && (
                <div className="view-more">
                    <button onClick={handleViewMore}>더 많은 상품 보기</button>
                </div>
            )}
        </section>
    )
}

export default ProductList