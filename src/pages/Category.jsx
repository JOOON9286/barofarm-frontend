import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../App.css"
import "../styles/pages/Category.css"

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
            </main>
            <Footer />
        </div>
    )
}

export default Category
