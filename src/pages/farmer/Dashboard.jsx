import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import { FaUserCircle } from "react-icons/fa"
import { BarChart2, ShoppingBag, Truck, CreditCard, Users, Calendar } from "lucide-react"
import axios from "axios"
import "../../styles/pages/Farmer/Dashboard.css"

function Dashboard() {
    const [farmerInfo, setFarmerInfo] = useState({ name: "", email: "" })

    useEffect(() => {
        const token = localStorage.getItem("accessToken")
        axios.get("http://localhost:8080/api/users/me", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(res => setFarmerInfo(res.data))
            .catch(err => console.error("농부 정보 불러오기 실패:", err))
    }, [])

    return (
        <div className="farmer-dashboard">
            <Header />
            <main className="dashboard-wrapper">
                <div className="dashboard-header">
                    <div className="dashboard-welcome">
                        <h1>{farmerInfo.name}님, 환영합니다!</h1>
                        <p>오늘도 신선한 농산물 판매를 응원합니다 🌿</p>
                    </div>
                </div>

                {/* 요약 KPI 박스 */}
                <section className="dashboard-summary">
                    <div className="summary-box">
                        <p>이번 주 매출</p>
                        <strong>₩1,200,000</strong>
                    </div>
                    <div className="summary-box">
                        <p>주문 수</p>
                        <strong>35건</strong>
                    </div>
                </section>

                <section className="dashboard-section">
                    <h3 className="section-title">기본 정보</h3>
                    <div className="top-section">
                        <div className="dashboard-card">
                            <div className="card-header">
                                <FaUserCircle className="card-icon" />
                                <span className="card-label">농부 내 정보</span>
                            </div>
                            <ul className="card-list">
                                <li>이름: {farmerInfo.name}</li>
                                <li>이메일: {farmerInfo.email}</li>
                                <li><Link to="/farmer/profile" className="card-link">프로필 보기</Link></li>
                            </ul>
                        </div>

                        <div className="dashboard-card">
                            <div className="card-header">
                                <ShoppingBag className="card-icon" />
                                <span className="card-label">상품 관리</span>
                            </div>
                            <ul className="card-list">
                                <li><Link to="/farmer/product">상품 등록</Link></li>
                                <li><Link to="/farmer/sales/history">판매 내역</Link></li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="dashboard-section">
                    <h3 className="section-title">운영 현황</h3>
                    <div className="bottom-section">
                        <div className="dashboard-card">
                            <div className="card-header">
                                <Truck className="card-icon" />
                                <span className="card-label">오늘 주문</span>
                            </div>
                            <ul className="card-list">
                                <li>홍길동 - 감자 3kg</li>
                                <li>김영희 - 사과 5개</li>
                            </ul>
                        </div>

                        <Link to="/farmer/b2b/requests" className="dashboard-card card-link-hover">
                            <div className="card-header">
                                <Users className="card-icon" />
                                <span className="card-label">B2B 거래처</span>
                            </div>
                            <ul className="card-list">
                                <li>초등학교 급식센터</li>
                                <li>○○ 식자재 업체</li>
                            </ul>
                        </Link>

                        <div className="dashboard-card">
                            <div className="card-header">
                                <BarChart2 className="card-icon" />
                                <span className="card-label">주간 매출 요약</span>
                            </div>
                            <div className="card-value">₩1,200,000</div>
                        </div>

                        <div className="dashboard-card">
                            <div className="card-header">
                                <Calendar className="card-icon" />
                                <span className="card-label">이번 주 배송 예정</span>
                            </div>
                            <ul className="card-list">
                                <li>6월 5일 - 상추 2kg</li>
                                <li>6월 7일 - 대파 1단</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default Dashboard;