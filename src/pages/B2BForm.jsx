"use client"

import { useState } from "react"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../styles/pages/B2BForm.css"
import axios from "axios"

const B2BForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        position: "",
        businessType: "",
        businessName: "",
        phone: "",
        email: "",
        region1: "",
        region2: "",
        detailAddress: "",
        inquiry: "",
        password: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const token = localStorage.getItem("accessToken") // 토큰 가져오기

            const response = await axios.post("http://localhost:8080/api/b2b/submit", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                }
            })

            alert("상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.")
            console.log("응답:", response.data)
        } catch (err) {
            console.error("에러:", err)
            alert("오류가 발생했습니다. 다시 시도해주세요.")
        }
    }

    return (
        <div className="App">
            <Header />
            <main>
                <div className="b2b-container">
                    <div className="b2b-header">
                        <h1>B2B 거래 상담</h1>
                        <p>
                            로컬팜과 함께 건강한 식문화를 만들어가세요. <br />
                            기업 및 단체 대량 구매, 납품 문의를 남겨주시면 담당자가 빠르게 연락드립니다.
                        </p>
                    </div>

                    <div className="b2b-content">
                        <form className="b2b-form" onSubmit={handleSubmit}>
                            <h2>상담 신청</h2>
                            <p className="form-notice">* 표시는 필수 입력 항목입니다.</p>

                            <div className="form-grid">
                                {/* 이름 */}
                                <div className="form-group">
                                    <label htmlFor="name"><span className="required">*</span> 이름</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                                </div>

                                {/* 직책 */}
                                <div className="form-group">
                                    <label htmlFor="position"><span className="required">*</span> 직함 및 직책</label>
                                    <input type="text" id="position" name="position" value={formData.position} onChange={handleChange} required />
                                </div>

                                {/* 사업 유형 */}
                                <div className="form-group">
                                    <label htmlFor="businessType"><span className="required">*</span> 기관 및 사업유형</label>
                                    <select id="businessType" name="businessType" value={formData.businessType} onChange={handleChange} required>
                                        <option value="">선택해주세요</option>
                                        <option value="restaurant">식당/레스토랑</option>
                                        <option value="cafe">카페/베이커리</option>
                                        <option value="hotel">호텔/리조트</option>
                                        <option value="company">기업/단체급식</option>
                                        <option value="retail">소매/유통</option>
                                        <option value="other">기타</option>
                                    </select>
                                </div>

                                {/* 사업명 */}
                                <div className="form-group">
                                    <label htmlFor="businessName"><span className="required">*</span> 기관 및 사업명</label>
                                    <input type="text" id="businessName" name="businessName" value={formData.businessName} onChange={handleChange} required />
                                </div>

                                {/* 전화 */}
                                <div className="form-group">
                                    <label htmlFor="phone"><span className="required">*</span> 연락처</label>
                                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                                </div>

                                {/* 이메일 */}
                                <div className="form-group">
                                    <label htmlFor="email"><span className="required">*</span> 이메일</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                                </div>

                                {/* 시도 */}
                                <div className="form-group">
                                    <label htmlFor="region1"><span className="required">*</span> 지역(시/도)</label>
                                    <select id="region1" name="region1" value={formData.region1} onChange={handleChange} required>
                                        <option value="">선택해주세요</option>
                                        <option value="서울특별시">서울특별시</option>
                                        <option value="경기도">경기도</option>
                                        <option value="부산광역시">부산광역시</option>
                                        {/* 생략 가능 */}
                                    </select>
                                </div>

                                {/* 시군구 */}
                                <div className="form-group">
                                    <label htmlFor="region2"><span className="required">*</span> 지역(시/군/구)</label>
                                    <select id="region2" name="region2" value={formData.region2} onChange={handleChange} required>
                                        <option value="">선택해주세요</option>
                                        <option value="강남구">강남구</option>
                                        <option value="서초구">서초구</option>
                                        <option value="기타">기타</option>
                                    </select>
                                </div>

                                {/* 상세 주소 */}
                                <div className="form-group full-width">
                                    <label htmlFor="detailAddress"><span className="required">*</span> 세부지역</label>
                                    <input type="text" id="detailAddress" name="detailAddress" value={formData.detailAddress} onChange={handleChange} required />
                                </div>

                                {/* 문의내용 */}
                                <div className="form-group full-width">
                                    <label htmlFor="inquiry">상담내용</label>
                                    <textarea id="inquiry" name="inquiry" value={formData.inquiry} onChange={handleChange} rows="6" placeholder="로컬팜과의 거래를 원하시는 품목 및 수량 정보를 자세히 적어주세요." />
                                </div>

                                {/* 비밀번호 */}
                                <div className="form-group">
                                    <label htmlFor="password">비밀번호</label>
                                    <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder="문의 확인용 비밀번호" />
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="submit-button">
                                    상담 신청하기
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default B2BForm