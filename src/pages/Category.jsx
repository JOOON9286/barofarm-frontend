import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import "../App.css";
import "../styles/pages/Category.css";
import { LuLeaf, LuApple, LuWheat } from "react-icons/lu";
import { FiArrowRight } from "react-icons/fi";

function Category() {
    const iconStyle = { size: 50, color: "#4A8F3C" };
    const arrowStyle = { size: 18, style: { marginLeft: "4px", verticalAlign: "middle" } };

    return (
        <div className="App">
            <Header />
            <main className="category-container">
                <div className="category-grid">
                    {/* 채소 */}
                    <div className="category-card">
                        <div className="category-icon">
                            <LuLeaf {...iconStyle} />
                        </div>
                        <h2>채소</h2>
                        <p>신선한 제철 채소를 만나보세요</p>
                        <a href="/category/vegetable" className="category-link">
                            구경하기 <FiArrowRight {...arrowStyle} />
                        </a>
                    </div>

                    {/* 과일 */}
                    <div className="category-card">
                        <div className="category-icon">
                            <LuApple {...iconStyle} />
                        </div>
                        <h2>과일</h2>
                        <p>달콤한 제철 과일을 만나보세요</p>
                        <a href="/category/fruit" className="category-link">
                            구경하기 <FiArrowRight {...arrowStyle} />
                        </a>
                    </div>

                    {/* 곡물 */}
                    <div className="category-card">
                        <div className="category-icon">
                            <LuWheat {...iconStyle} />
                        </div>
                        <h2>곡물</h2>
                        <p>건강한 국내산 곡물을 만나보세요</p>
                        <a href="/category/grain" className="category-link">
                            구경하기 <FiArrowRight {...arrowStyle} />
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default Category;