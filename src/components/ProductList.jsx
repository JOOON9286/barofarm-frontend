import "./ProductList.css"

const products = [
    {
        id: 1,
        name: "유기농 당근",
        price: 3800,
        discount: 10,
        origin: "강원도 횡성",
        image: "/placeholder.svg?height=200&width=200",
    },
    {
        id: 2,
        name: "친환경 양배추",
        price: 4500,
        discount: 15,
        origin: "제주도 서귀포",
        image: "/placeholder.svg?height=200&width=200",
    },
    {
        id: 3,
        name: "무농약 토마토",
        price: 5200,
        discount: 0,
        origin: "충청남도 부여",
        image: "/placeholder.svg?height=200&width=200",
    },
    {
        id: 4,
        name: "유기농 감자",
        price: 3500,
        discount: 5,
        origin: "강원도 평창",
        image: "/placeholder.svg?height=200&width=200",
    },
    {
        id: 5,
        name: "친환경 딸기",
        price: 8900,
        discount: 0,
        origin: "경상북도 상주",
        image: "/placeholder.svg?height=200&width=200",
    },
    {
        id: 6,
        name: "무농약 버섯",
        price: 4200,
        discount: 10,
        origin: "경기도 양평",
        image: "/placeholder.svg?height=200&width=200",
    },
    {
        id: 7,
        name: "유기농 사과",
        price: 12000,
        discount: 5,
        origin: "경상북도 청송",
        image: "/placeholder.svg?height=200&width=200",
    },
    {
        id: 8,
        name: "친환경 시금치",
        price: 3200,
        discount: 0,
        origin: "전라남도 해남",
        image: "/placeholder.svg?height=200&width=200",
    },
]

const ProductList = () => {
    return (
        <section className="product-section">
            <div className="product-header">
                <h2>신선한 로컬 농산물</h2>
                <p>지역 농부들이 정성껏 키운 제철 농산물을 만나보세요</p>
            </div>

            <div className="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="product-image">
                            <img src={product.image || "/placeholder.svg"} alt={product.name} />
                            {product.discount > 0 && <span className="discount-badge">{product.discount}% OFF</span>}
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="product-origin">{product.origin}</p>
                            <div className="product-price">
                                {product.discount > 0 ? (
                                    <>
                                        <span className="original-price">{product.price.toLocaleString()}원</span>
                                        <span className="discounted-price">
                      {Math.round(product.price * (1 - product.discount / 100)).toLocaleString()}원
                    </span>
                                    </>
                                ) : (
                                    <span className="discounted-price">{product.price.toLocaleString()}원</span>
                                )}
                            </div>
                        </div>
                        <button className="add-to-cart-btn">장바구니 담기</button>
                    </div>
                ))}
            </div>

            <div className="view-more">
                <button>더 많은 상품 보기</button>
            </div>
        </section>
    )
}

export default ProductList
