"use client"

import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import { FaUserCircle } from "react-icons/fa"
import { BarChart2, ShoppingBag, Truck, Users, Calendar } from "lucide-react"
import axios from "axios"
import "../../styles/pages/Farmer/Dashboard.css"

function Dashboard() {
    const [farmerInfo, setFarmerInfo] = useState({ name: "", email: "" })

    // 대시보드 요약 데이터 상태
    const [dashboardSummary, setDashboardSummary] = useState({
        weeklyRevenue: 0,
        orderCount: 0,
        loading: true,
    })

    // 이번 주 시작일과 종료일 계산 (월요일~일요일)
    const getThisWeekRange = () => {
        const now = new Date()
        const dayOfWeek = now.getDay() // 0: 일요일, 1: 월요일, ..., 6: 토요일

        // 월요일을 주의 시작으로 계산
        const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek // 일요일인 경우 -6, 그 외는 1-dayOfWeek
        const startOfWeek = new Date(now)
        startOfWeek.setDate(now.getDate() + mondayOffset) // 이번 주 월요일
        startOfWeek.setHours(0, 0, 0, 0)

        const endOfWeek = new Date(startOfWeek)
        endOfWeek.setDate(startOfWeek.getDate() + 6) // 이번 주 일요일
        endOfWeek.setHours(23, 59, 59, 999)

        return { startOfWeek, endOfWeek }
    }

    // 상태 매핑 함수 (FarmerSalesHistory와 동일)
    const mapStatus = (apiStatus) => {
        const statusMap = {
            PENDING: "결제대기",
            PAID: "결제완료",
            PAYMENT_COMPLETED: "결제완료",
            SHIPPING: "배송중",
            COMPLETED: "배송완료",
            CANCELLED: "주문취소",
        }
        return statusMap[apiStatus] || apiStatus
    }

    // 대시보드 데이터 가져오기 (기존 판매 내역 API 활용)
    const fetchDashboardSummary = async () => {
        try {
            const token = localStorage.getItem("accessToken")
            if (!token) {
                throw new Error("인증 토큰이 없습니다.")
            }

            console.log("📡 대시보드 데이터 API 호출 시작: http://localhost:8080/api/order/sales/history")

            const response = await fetch("http://localhost:8080/api/order/sales/history", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            })

            if (!response.ok) {
                throw new Error("판매 내역을 불러오는데 실패했습니다.")
            }

            const apiData = await response.json()
            console.log("📋 대시보드용 API 데이터:", apiData)

            // 이번 주 범위 계산
            const { startOfWeek, endOfWeek } = getThisWeekRange()
            console.log("📅 이번 주 범위:", startOfWeek.toISOString(), "~", endOfWeek.toISOString())

            // 이번 주 주문들만 필터링
            const thisWeekOrders = apiData.filter((order) => {
                const orderDate = new Date(order.orderedAt)
                return orderDate >= startOfWeek && orderDate <= endOfWeek
            })

            console.log("📊 이번 주 주문 건수:", thisWeekOrders.length)

            // 이번 주 매출 합계 계산 (취소된 주문 제외)
            const weeklyRevenue = thisWeekOrders
                .filter((order) => mapStatus(order.status) !== "주문취소")
                .reduce((sum, order) => sum + order.totalAmount, 0)

            // 이번 주 주문 건수 (취소된 주문 제외)
            const orderCount = thisWeekOrders.filter((order) => mapStatus(order.status) !== "주문취소").length

            console.log("💰 이번 주 매출:", weeklyRevenue)
            console.log("📦 이번 주 주문 건수:", orderCount)

            setDashboardSummary({
                weeklyRevenue,
                orderCount,
                loading: false,
            })
        } catch (err) {
            console.error("❌ 대시보드 데이터 로딩 오류:", err)
            setDashboardSummary((prev) => ({ ...prev, loading: false }))
        }
    }

    // 컴포넌트 마운트 시 대시보드 데이터 로드
    useEffect(() => {
        fetchDashboardSummary()
    }, [])

    useEffect(() => {
        const token = localStorage.getItem("accessToken")
        axios
            .get("http://localhost:8080/api/users/me", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((res) => setFarmerInfo(res.data))
            .catch((err) => console.error("농부 정보 불러오기 실패:", err))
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
                        {dashboardSummary.loading ? (
                            <div className="loading-spinner-small"></div>
                        ) : (
                            <strong>₩{dashboardSummary.weeklyRevenue.toLocaleString()}</strong>
                        )}
                    </div>
                    <div className="summary-box">
                        <p>주문 수</p>
                        {dashboardSummary.loading ? (
                            <div className="loading-spinner-small"></div>
                        ) : (
                            <strong>{dashboardSummary.orderCount.toLocaleString()}건</strong>
                        )}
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
                                <li>
                                    <Link to="/farmer/profile" className="card-link">
                                        프로필 보기
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="dashboard-card">
                            <div className="card-header">
                                <ShoppingBag className="card-icon" />
                                <span className="card-label">상품 관리</span>
                            </div>
                            <ul className="card-list">
                                <li>
                                    <Link to="/farmer/product">상품 등록</Link>
                                </li>
                                <li>
                                    <Link to="/farmer/sales/history">판매 내역</Link>
                                </li>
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
                                <li>이대정 - 감자 1박스</li>
                                <li>이현욱 - 고구마 1박스</li>
                            </ul>
                        </div>

                        <Link to="/farmer/b2b/requests" className="dashboard-card card-link-hover">
                            <div className="card-header">
                                <Users className="card-icon" />
                                <span className="card-label">B2B 거래처</span>
                            </div>
                            <ul className="card-list">
                                <li>거래 신청 목록</li>
                                <li>거래 현황</li>
                            </ul>
                        </Link>

                        <div className="dashboard-card">
                            <div className="card-header">
                                <BarChart2 className="card-icon" />
                                <span className="card-label">주간 매출 요약</span>
                            </div>
                            {dashboardSummary.loading ? (
                                <div className="loading-spinner-small"></div>
                            ) : (
                                <div className="card-value">₩{dashboardSummary.weeklyRevenue.toLocaleString()}</div>
                            )}
                        </div>

                        <div className="dashboard-card">
                            <div className="card-header">
                                <Calendar className="card-icon" />
                                <span className="card-label">이번 주 배송 목록</span>
                            </div>
                            <ul className="card-list">
                                <li>6월 10일 - 상추</li>
                                <li>6월 11일 - 대파</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    )
}

export default Dashboard
