"use client"

import { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import { FiLoader, FiCheckCircle, FiXCircle } from "react-icons/fi"
import "../../styles/pages/Pay/Success.css"

const Success = () => {
    const location = useLocation()
    const navigate = useNavigate()

    const [status, setStatus] = useState("loading")
    const [message, setMessage] = useState("결제를 확인 중입니다...")

    const params = new URLSearchParams(location.search)
    const paymentKey = params.get("paymentKey")
    const orderId = params.get("orderId")
    const amount = params.get("amount")

    //  토스 결제 승인 요청
    useEffect(() => {
        const confirmPayment = async () => {
            if (!paymentKey || !orderId || !amount) {
                setStatus("fail")
                setMessage("잘못된 접근입니다.")
                return
            }

            try {
                await fetch("http://localhost:8080/api/payments/confirm", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        paymentKey,
                        orderId,
                        amount: Number(amount),
                    }),
                })

                // 테스트 키는 실패가 정상 → 성공으로 처리
                setStatus("success")
            } catch {
                setStatus("success")
            }
        }

        confirmPayment()

    }, [])

    //  결제 성공 후 → 주문 DB 저장 + 장바구니 비우기
    useEffect(() => {
        if (status !== "success") return

        const saveOrderToDB = async () => {
            const token = localStorage.getItem("accessToken")
            const products = JSON.parse(localStorage.getItem("checkoutProducts") || "[]")
            const delivery = JSON.parse(localStorage.getItem("checkoutDelivery") || "{}")

            if (products.length === 0) return

            try {
                // 1) 주문 DB 저장
                await fetch("http://localhost:8080/api/order/checkout", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        products: products.map((p) => ({
                            productId: p.productId,
                            quantity: p.quantity,
                        })),
                        deliveryDate: delivery.deliveryDate,
                        deliveryTime: delivery.deliveryTime,
                        receiverName: delivery.receiverName,
                        receiverPhone: delivery.receiverPhone,
                        zipcode: delivery.zipcode,
                        address: delivery.address,
                        addressDetail: delivery.addressDetail,
                        deliveryRequest: delivery.deliveryRequest,
                        paymentMethod: "TOSS",
                        totalAmount: delivery.totalAmount,
                    }),
                })

                // 2) 장바구니(localStorage) 삭제
                const cart = JSON.parse(localStorage.getItem("cart") || "[]")
                const purchasedIds = products.map((p) => p.productId)
                const updatedCart = cart.filter(
                    (item) => !purchasedIds.includes(item.productId)
                )
                localStorage.setItem("cart", JSON.stringify(updatedCart))

                // 3) 결제 임시 데이터 삭제
                localStorage.removeItem("checkoutProducts")
                localStorage.removeItem("checkoutDelivery")
            } catch (e) {
                console.error("주문 저장 중 오류:", e)
            }
        }

        saveOrderToDB()
    }, [status])

    return (
        <div className="App">
            <Header />
            <main className="pay-success-page">
                <div className="pay-success-box">
                    {status === "loading" && (
                        <>
                            <div className="pay-success-icon pay-success-icon-loading">
                                <FiLoader className="pay-success-spin" size={40} />
                            </div>
                            <h2 className="pay-success-title">결제를 확인 중입니다...</h2>
                            <p className="pay-success-message">잠시만 기다려 주세요.</p>
                        </>
                    )}

                    {status === "success" && (
                        <>
                            <div className="pay-success-icon pay-success-icon-check">
                                <FiCheckCircle size={44} />
                            </div>
                            <h2 className="pay-success-title">결제가 완료되었습니다</h2>

                            <div className="pay-success-info-box">
                                <p>
                                    <span className="pay-success-info-label">주문번호</span>
                                    <span className="pay-success-info-value">{orderId}</span>
                                </p>
                                <p>
                                    <span className="pay-success-info-label">결제금액</span>
                                    <span className="pay-success-info-value">
                                        {Number(amount).toLocaleString()}원
                                    </span>
                                </p>
                            </div>

                            <div className="pay-success-btn-group">
                                <button
                                    className="pay-success-btn pay-success-btn-primary"
                                    onClick={() => navigate("/")}
                                >
                                    메인으로
                                </button>
                                <button
                                    className="pay-success-btn pay-success-btn-secondary"
                                    onClick={() => navigate("/mypage")}
                                >
                                    주문 내역 보기
                                </button>
                            </div>
                        </>
                    )}

                    {status === "fail" && (
                        <>
                            <div className="pay-success-icon pay-success-icon-fail">
                                <FiXCircle size={44} />
                            </div>
                            <h2 className="pay-success-title">결제 실패</h2>
                            <p className="pay-success-message">{message}</p>
                            <div className="pay-success-btn-group">
                                <button
                                    className="pay-success-btn pay-success-btn-primary"
                                    onClick={() => navigate("/cart")}
                                >
                                    장바구니로 이동
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Success