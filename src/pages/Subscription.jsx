import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../App.css"
import "../styles/pages/Subscription.css"
import { FiShoppingCart, FiCreditCard, FiTruck } from "react-icons/fi"

function Subscription() {
    const subscriptionPlans = [
        {
            id: 1,
            name: "채소 박스",
            price: 29000,
            period: "주 1회",
            description: "제철 유기농 채소를 엄선하여 배송해 드립니다.",
            items: ["시금치", "당근", "양파", "감자", "브로콜리", "등 제철 채소 5-7종"],
            image: "/vegetable-box.png",
            popular: true,
        },
        {
            id: 2,
            name: "과일 박스",
            price: 39000,
            period: "주 1회",
            description: "달콤한 제철 과일을 엄선하여 배송해 드립니다.",
            items: ["사과", "배", "귤", "딸기", "포도", "등 제철 과일 3-5종"],
            image: "/fruit-box.png",
            popular: false,
        },
        {
            id: 3,
            name: "혼합 박스",
            price: 45000,
            period: "주 1회",
            description: "채소와 과일을 함께 즐길 수 있는 구성입니다.",
            items: ["채소 3-4종", "과일 2-3종", "계절에 따라 구성이 변경됩니다"],
            image: "/mixed-box.png",
            popular: false,
        },
    ]

    const testimonials = [
        {
            id: 1,
            name: "김준",
            location: "서울시 강남구",
            comment:
                "매주 배송되는 신선한 채소로 건강한 식단을 유지하고 있어요. 아이들도 좋아해서 가족 모두가 만족하고 있습니다.",
            rating: 5,
        },
        {
            id: 2,
            name: "이현욱",
            location: "경기도 성남시",
            comment: "직접 농장에서 수확한 듯한 신선함이 느껴져요. 마트에서 살 때보다 오래 보관할 수 있어서 좋습니다.",
            rating: 4,
        },
        {
            id: 3,
            name: "노종민",
            location: "인천시 연수구",
            comment:
                "정기구독 시작한 지 3개월 됐는데, 매번 다양한 채소가 와서 새로운 요리에 도전하게 되네요. 신선도도 최고예요!",
            rating: 5,
        },
    ]

    return (
        <div className="App">
            <Header />
            <main>
                <div className="hero-section">
                    <div className="container">
                        <h1 className="hero-title">정기구독</h1>
                        <p className="hero-description">
                            매주 신선한 로컬푸드를 정기적으로 받아보세요. 농부의 정성과 제철의 맛을 그대로 전해드립니다.
                        </p>
                    </div>
                </div>

                <div className="subscription-plans">
                    <div className="container">
                        <h2 className="section-title">구독 상품</h2>

                        <div className="plans-grid">
                            {subscriptionPlans.map((plan) => (
                                <div key={plan.id} className="plan-card card-highlight">
                                    <img src={plan.image || "/placeholder.svg"} alt={plan.name} className="plan-image"/>
                                    <div className="plan-info">
                                        <h3 className="plan-name">{plan.name}</h3>
                                        <p className="plan-price">
                                            {plan.price.toLocaleString()}원 / {plan.period}
                                        </p>
                                        <p className="plan-description">{plan.description}</p>
                                        <div className="plan-items">
                                            <h4>포함 품목</h4>
                                            <ul>
                                                {plan.items.map((item, index) => (
                                                    <li key={index}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <button className="subscribe-button">구독하기</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="how-it-works">
                    <div className="container">
                        <h2 className="section-title">이용 방법</h2>

                        <div className="steps-grid">
                            <div className="step-card">
                                <div className="step-icon">
                                    <FiShoppingCart size={42} />
                                </div>
                                <h3 className="step-title">구독 상품 선택</h3>
                                <p>원하는 구독 상품을 선택하고 배송 주기를 설정하세요.</p>
                            </div>

                            <div className="step-card">
                                <div className="step-icon">
                                    <FiCreditCard size={42} />
                                </div>
                                <h3 className="step-title">결제 및 배송 정보 입력</h3>
                                <p>간편하게 결제하고 배송받을 주소를 입력하세요.</p>
                            </div>

                            <div className="step-card">
                                <div className="step-icon">
                                    <FiTruck size={42} />
                                </div>
                                <h3 className="step-title">신선한 농산물 수령</h3>
                                <p>설정한 주기에 맞춰 신선한 농산물을 받아보세요.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="testimonials">
                    <div className="container">
                        <h2 className="section-title">구독자 후기</h2>

                        <div className="testimonials-grid">
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.id} className="testimonial-card">
                                    <div className="rating">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={`star ${i < testimonial.rating ? "filled" : ""}`}>
                                                ★
                                            </span>
                                        ))}
                                    </div>
                                    <p className="testimonial-text">"{testimonial.comment}"</p>
                                    <div>
                                        <p className="testimonial-author">{testimonial.name}</p>
                                        <p className="testimonial-location">{testimonial.location}</p>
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

export default Subscription