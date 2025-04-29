import Header from "../components/Header"
import Footer from "../components/Footer"
import "../App.css"
import "./Category.css"

function Category() {
    return (
        <div className="App">
            <Header />
            <main className="category-container">
                <h1 className="category-title">카테고리</h1>

                <div className="category-grid">
                    <div className="category-card">
                        <div className="category-icon">🥕</div>
                        <h2>채소</h2>
                        <p>신선한 제철 채소를 만나보세요</p>
                        <a href="/category/vegetable" className="category-link">
                            구경하기 →
                        </a>
                    </div>

                    <div className="category-card">
                        <div className="category-icon">🍎</div>
                        <h2>과일</h2>
                        <p>달콤한 제철 과일을 만나보세요</p>
                        <a href="/category/fruit" className="category-link">
                            구경하기 →
                        </a>
                    </div>

                    <div className="category-card">
                        <div className="category-icon">🌾</div>
                        <h2>곡물</h2>
                        <p>건강한 국내산 곡물을 만나보세요</p>
                        <a href="/category/grain" className="category-link">
                            구경하기 →
                        </a>
                    </div>

                    <div className="category-card">
                        <div className="category-icon">🍯</div>
                        <h2>가공식품</h2>
                        <p>정성껏 만든 건강한 가공식품</p>
                        <a href="/category/processed" className="category-link">
                            구경하기 →
                        </a>
                    </div>
                </div>

                <h2 className="popular-title">인기 상품</h2>
                <div className="product-grid">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="product-card">
                            <img src="/placeholder.svg?height=200&width=200" alt="상품 이미지" className="product-image" />
                            <div className="product-info">
                                <h3>유기농 상품 {item}</h3>
                                <p className="product-origin">강원도 횡성</p>
                                <div className="product-price-container">
                                    <span className="product-price">12,000원</span>
                                    <button className="add-cart-button">담기</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Category
