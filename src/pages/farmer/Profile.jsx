import { useState } from "react"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import ChangePasswordModal from "./ChangePasswordModal"
import "../../App.css"
import "../../styles/pages/Farmer/Profile.css"

function FarmerProfile() {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <div className="App">
            <Header />

            <div className="farmer-profile-page container">
                <aside className="sidebar">
                    <h2>B2B</h2>
                    <ul>
                        <li><a href="#">B2B 거래 목록</a></li>
                    </ul>

                    <h2>상품관리</h2>
                    <ul>
                        <li><a href="#">상품 등록</a></li>
                        <li><a href="#">등록 상품 확인</a></li>
                        <li><a href="#">판매상품 확인</a></li>
                    </ul>

                    <h2>매출 관리</h2>
                    <ul>
                        <li><a href="#">월 / 연 매출 확인</a></li>
                    </ul>
                </aside>

                <main className="profile-content">
                    <h2 className="profile-title">내 정보</h2>
                    <table>
                        <tbody>
                        <tr>
                            <th>이름</th>
                            <td>박교현</td>
                        </tr>
                        <tr>
                            <th>이메일</th>
                            <td><strong>abcdef@naver.com</strong></td>
                        </tr>
                        <tr>
                            <th>전화번호</th>
                            <td><strong>010-1234-5678</strong></td>
                        </tr>
                        <tr>
                            <th>비밀번호 변경</th>
                            <td>
                                <button
                                    className="change-password-btn"
                                    onClick={() => setIsModalOpen(true)}
                                >
                                    비밀번호 변경
                                </button>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </main>
            </div>

            <ChangePasswordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <Footer />
        </div>
    )
}

export default FarmerProfile