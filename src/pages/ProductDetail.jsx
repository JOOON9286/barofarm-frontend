"use client"

import { useState } from "react"
import { useParams } from "react-router-dom"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../App.css"
import "../styles/pages/ProductDetail.css"

function ProductDetail() {
    const { id } = useParams()
    const [quantity, setQuantity] = useState(1)
    const [activeTab, setActiveTab] = useState("description")
    const [selectedImage, setSelectedImage] = useState(0)

    // 상품 상세 정보 (실제로는 API에서 가져와야 함)
    const product = {
        id: id || 1,
        name: "유기농 당근",
        price: 3800,
        discount: 10,
        discountedPrice: 3420,
        origin: "강원도 횡성",
        farmer: "김철수 농부",
        rating: 4.8,
        reviewCount: 128,
        stock: 50,
        description:
            "강원도 횡성에서 정성껏 재배한 유기농 당근입니다. 아삭한 식감과 달콤한 맛이 일품입니다. 샐러드, 즙, 반찬 등 다양한 요리에 활용해보세요.",
        images: [
            "/placeholder.svg?height=400&width=400",
            "/placeholder.svg?height=400&width=400",
            "/placeholder.svg?height=400&width=400",
            "/placeholder.svg?height=400&width=400",
        ],
        details: {
            weight: "1kg (5-7개)",
            storage: "냉장 보관 (0~5℃)",
            expiry: "수령일로부터 7일 이내 섭취 권장",
            delivery: "새벽배송 / 택배배송",
        },
        nutrition: {
            calories: "41kcal",
            carbs: "10g",
            protein: "0.9g",
            fat: "0.2g",
            vitamin_a: "835μg",
        },
    }

    const handleQuantityChange = (amount) => {
        const newQuantity = quantity + amount
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity)
        }
    }

    const handleAddToCart = () => {
        alert(`장바구니에 ${product.name} ${quantity}개가 추가되었습니다.`)
    }

    const handleBuyNow = () => {
        alert(`${product.name} ${quantity}개 구매를 진행합니다.`)
    }

    return (
        <div className="App">
            <Header />
            <main>
                <div className="product-container">
                    <div className="product-grid">
                        {/* 상품 정보 섹션 */}
                        <div className="product-info-grid">
                            {/* 상품 이미지 */}
                            <div>
                                <div className="product-gallery">
                                    <img
                                        src={product.images[selectedImage] || "/placeholder.svg"}
                                        alt={product.name}
                                        className="main-image"
                                    />
                                </div>
                                <div className="thumbnail-grid">
                                    {product.images.map((image, index) => (
                                        <img
                                            key={index}
                                            src={image || "/placeholder.svg"}
                                            alt={`${product.name} ${index + 1}`}
                                            className={`thumbnail ${selectedImage === index ? "active" : ""}`}
                                            onClick={() => setSelectedImage(index)}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* 상품 정보 */}
                            <div>
                                <div>
                                    <span className="product-badge">유기농</span>
                                    <h1 className="product-title">{product.name}</h1>
                                    <p className="product-origin">
                                        {product.origin} | {product.farmer}
                                    </p>
                                    <div className="product-rating">
                                        <div className="rating-stars">
                                            {[...Array(5)].map((_, i) => (
                                                <span key={i} className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}>
                          ★
                        </span>
                                            ))}
                                        </div>
                                        <span>
                      {product.rating} ({product.reviewCount}개 후기)
                    </span>
                                    </div>
                                </div>

                                <div>
                                    {product.discount > 0 ? (
                                        <>
                                            <p className="original-price">{product.price.toLocaleString()}원</p>
                                            <div className="price-container">
                                                <span className="discount-badge">{product.discount}% OFF</span>
                                                <p className="discounted-price">{product.discountedPrice.toLocaleString()}원</p>
                                            </div>
                                        </>
                                    ) : (
                                        <p className="discounted-price">{product.price.toLocaleString()}원</p>
                                    )}
                                </div>

                                <div className="product-details">
                                    <div className="detail-row">
                                        <span>원산지</span>
                                        <span>{product.origin}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span>배송방법</span>
                                        <span>새벽배송 / 택배배송</span>
                                    </div>
                                    <div className="detail-row">
                                        <span>배송비</span>
                                        <span>3,000원 (30,000원 이상 구매 시 무료)</span>
                                    </div>
                                </div>

                                <div>
                                    <div className="quantity-selector">
                                        <span className="quantity-label">수량</span>
                                        <div className="quantity-controls">
                                            <button onClick={() => handleQuantityChange(-1)} className="quantity-button">
                                                -
                                            </button>
                                            <span className="quantity-display">{quantity}</span>
                                            <button onClick={() => handleQuantityChange(1)} className="quantity-button">
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="total-price">
                                        <span className="total-price-label">총 상품 금액</span>
                                        <span className="total-price-value">{(product.discountedPrice * quantity).toLocaleString()}원</span>
                                    </div>
                                </div>

                                <div className="action-buttons">
                                    <button onClick={handleAddToCart} className="cart-button">
                                        장바구니 담기
                                    </button>
                                    <button onClick={handleBuyNow} className="buy-button">
                                        바로 구매하기
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* 상품 상세 정보 탭 */}
                        <div>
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
                            </div>

                            {activeTab === "description" && (
                                <div className="tab-content">
                                    <p className="product-description">{product.description}</p>
                                    <img src="/placeholder.svg?height=600&width=1000" alt="상품 상세 이미지" className="detail-image" />
                                    <img src="/placeholder.svg?height=600&width=1000" alt="상품 상세 이미지" className="detail-image" />
                                </div>
                            )}

                            {activeTab === "details" && (
                                <div className="tab-content">
                                    <h3 className="info-title">상품 정보</h3>

                                    <div className="info-grid">
                                        <div className="info-card">
                                            <h4 className="info-card-title">기본 정보</h4>
                                            <div className="info-item">
                                                <span className="info-label">중량/용량</span>
                                                <span>{product.details.weight}</span>
                                                <span className="info-label">보관방법</span>
                                                <span>{product.details.storage}</span>
                                                <span className="info-label">유통기한</span>
                                                <span>{product.details.expiry}</span>
                                                <span className="info-label">배송방법</span>
                                                <span>{product.details.delivery}</span>
                                            </div>
                                        </div>

                                        <div className="info-card">
                                            <h4 className="info-card-title">영양 정보</h4>
                                            <div className="info-item">
                                                <span className="info-label">열량</span>
                                                <span>{product.nutrition.calories}</span>
                                                <span className="info-label">탄수화물</span>
                                                <span>{product.nutrition.carbs}</span>
                                                <span className="info-label">단백질</span>
                                                <span>{product.nutrition.protein}</span>
                                                <span className="info-label">지방</span>
                                                <span>{product.nutrition.fat}</span>
                                                <span className="info-label">비타민 A</span>
                                                <span>{product.nutrition.vitamin_a}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="caution-title">취급 주의사항</h4>
                                        <ul className="caution-list">
                                            <li>직사광선을 피해 서늘한 곳에 보관하세요.</li>
                                            <li>조리 및 보관 시 위생에 주의하세요.</li>
                                            <li>개봉 후에는 빠른 시일 내에 섭취하는 것을 권장합니다.</li>
                                            <li>이상이 있을 경우 구매처에 문의하세요.</li>
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {activeTab === "reviews" && (
                                <div className="tab-content">
                                    <div className="reviews-header">
                                        <div>
                                            <h3 className="reviews-title">구매 후기 ({product.reviewCount})</h3>
                                            <div className="product-rating">
                                                <div className="rating-stars">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span key={i} className={`star ${i < Math.floor(product.rating) ? "filled" : ""}`}>
                              ★
                            </span>
                                                    ))}
                                                </div>
                                                <span>{product.rating}</span>
                                            </div>
                                        </div>
                                        <button className="write-review-button">후기 작성하기</button>
                                    </div>

                                    <div>
                                        {/* 샘플 리뷰 */}
                                        {[1, 2, 3].map((reviewId) => (
                                            <div key={reviewId} className="review-item">
                                                <div className="review-header">
                                                    <div>
                                                        <div className="rating-stars">
                                                            {[...Array(5)].map((_, i) => (
                                                                <span key={i} className={`star ${i < 5 ? "filled" : ""}`}>
                                  ★
                                </span>
                                                            ))}
                                                        </div>
                                                        <span className="review-author">홍길동</span>
                                                        <span className="review-date">2023.06.15</span>
                                                    </div>
                                                    <div>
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
                        </div>
                    </div>

                    {/* 추천 상품 */}
                    <div>
                        <h2 className="recommended-title">함께 구매하면 좋은 상품</h2>
                        <div className="recommended-grid">
                            {[1, 2, 3, 4].map((itemId) => (
                                <div key={itemId} className="recommended-card">
                                    <div className="recommended-image-container">
                                        <img src="/placeholder.svg?height=200&width=200" alt="추천 상품" className="recommended-image" />
                                        {itemId % 2 === 0 && <span className="recommended-discount">10% OFF</span>}
                                    </div>
                                    <div className="recommended-info">
                                        <h3 className="recommended-name">추천 상품 {itemId}</h3>
                                        <p className="recommended-origin">경상북도 상주</p>
                                        <div className="recommended-price-container">
                      <span className={`recommended-price ${itemId % 2 === 0 ? "discounted" : ""}`}>
                        {(12000 - (itemId % 2 === 0 ? 1200 : 0)).toLocaleString()}원
                      </span>
                                            <button className="add-cart-button">담기</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default ProductDetail
