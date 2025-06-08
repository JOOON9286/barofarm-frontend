"use client"

import { useState } from "react"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import Sidebar from "../../components/User/MyPage/Sidebar"
import ProfileSection from "../../components/User/MyPage/ProfileSection"
import OrdersSection from "../../components/User/MyPage/OrdersSection"
import AddressesSection from "../../components/User/MyPage/AddressesSection"
import WishlistSection from "../../components/User/MyPage/WishlistSection"
import SettingsSection from "../../components/User/MyPage/SettingsSection"
import B2BStatusSection from "../../components/User/MyPage/B2BStatusSection"
import "../../styles/pages/User/MyPage.css"

function MyPage() {
    const [activeTab, setActiveTab] = useState("profile")

    return (
        <div className="App">
            <Header />
            <main className="mypage-container">
                <div className="mypage-header">
                    <h1>마이페이지</h1>
                    <p>안녕하세요! 회원님의 정보와 주문 내역을 확인하세요.</p>
                </div>

                <div className="mypage-content">
                    <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                    <div className="mypage-main">
                        {activeTab === "profile" && <ProfileSection />}
                        {activeTab === "orders" && <OrdersSection />}
                        {activeTab === "addresses" && <AddressesSection />}
                        {activeTab === "wishlist" && <WishlistSection />}
                        {activeTab === "b2b" && <B2BStatusSection />}
                        {activeTab === "settings" && <SettingsSection />}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default MyPage
