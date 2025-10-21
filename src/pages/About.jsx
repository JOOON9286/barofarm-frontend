import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import "../App.css";
import "../styles/pages/About.css";
import { FaLeaf, FaGlobeAmericas, FaUserAlt } from "react-icons/fa";

function About() {
    return (
        <div className="App">
            <Header />
            <main>
                <div className="hero-section">
                    <div className="container">
                        <h1 className="hero-title">로컬푸드란?</h1>
                        <p className="hero-description">
                            로컬푸드는 장거리 운송과 다단계 유통과정을 거치지 않고, 지역에서 생산된 농산물을 지역에서 소비하는 것을
                            의미합니다. 이는 신선한 식품을 소비자에게 제공하고, 지역 농업을 지원하며, 환경 부담을 줄이는 데
                            기여합니다.
                        </p>
                    </div>
                </div>

                <div className="benefits-section">
                    <div className="container">
                        <h2 className="section-title">로컬푸드의 장점</h2>

                        <div className="benefits-grid">
                            <div className="benefit-card">
                                <div className="benefit-icon-wrapper">
                                    <FaLeaf className="benefit-icon" />
                                </div>
                                <h3 className="benefit-title">신선함</h3>
                                <p>
                                    수확 후 짧은 시간 내에 소비자에게 전달되어 신선도와 영양가가 높습니다. 장거리 운송 과정에서 발생하는
                                    품질 저하를 최소화합니다.
                                </p>
                            </div>

                            <div className="benefit-card">
                                <div className="benefit-icon-wrapper">
                                    <FaGlobeAmericas className="benefit-icon" />
                                </div>
                                <h3 className="benefit-title">환경 보호</h3>
                                <p>
                                    장거리 운송에 따른 탄소 배출을 줄이고, 포장재 사용을 최소화하여 환경 부담을 줄입니다. 지속 가능한 농업
                                    방식을 장려합니다.
                                </p>
                            </div>

                            <div className="benefit-card">
                                <div className="benefit-icon-wrapper">
                                    <FaUserAlt className="benefit-icon" />
                                </div>
                                <h3 className="benefit-title">지역 경제 활성화</h3>
                                <p>
                                    지역 농부들에게 공정한 가격을 제공하고, 지역 내 일자리 창출과 경제 순환에 기여합니다. 농촌 공동체를
                                    지원합니다.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="process-section">
                    <div className="container">
                        <h2 className="section-title">로컬푸드 시스템</h2>

                        <div className="process-container">
                            <div className="process-step">
                                <div className="step-number">1</div>
                                <div className="step-content">
                                    <h3>지역 농부의 생산</h3>
                                    <p>지역 농부들이 친환경적인 방식으로 농산물을 생산합니다. 제철 작물과 다양한 품종을 재배합니다.</p>
                                </div>
                            </div>

                            <div className="process-step">
                                <div className="step-number">2</div>
                                <div className="step-content">
                                    <h3>직거래 유통</h3>
                                    <p>
                                        중간 유통 단계를 최소화하여 농부에서 소비자로 직접 전달됩니다. 로컬푸드 직매장, 파머스 마켓, 꾸러미
                                        배송 등 다양한 방식으로 유통됩니다.
                                    </p>
                                </div>
                            </div>

                            <div className="process-step">
                                <div className="step-number">3</div>
                                <div className="step-content">
                                    <h3>지역 내 소비</h3>
                                    <p>
                                        지역 주민들이 신선한 로컬푸드를 구매하고 소비합니다. 생산자와 소비자 간의 직접적인 관계가
                                        형성됩니다.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default About;