"use client"

import { useState } from "react"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../styles/pages/B2BForm.css"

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
        password: "",
        file: null,
    })

    const [fileName, setFileName] = useState("")

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value,
        })
    }

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFormData({
                ...formData,
                file: e.target.files[0],
            })
            setFileName(e.target.files[0].name)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("제출된 데이터:", formData)
        // 여기에 폼 제출 로직 추가
        alert("상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.")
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
                        <div className="b2b-benefits">
                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="40"
                                        height="40"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                    </svg>
                                </div>
                                <h3>품질 보증</h3>
                                <p>엄선된 농가에서 재배한 신선한 농산물만을 제공합니다.</p>
                            </div>
                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="40"
                                        height="40"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                    </svg>
                                </div>
                                <h3>안정적인 공급</h3>
                                <p>계약 재배를 통한 안정적인 물량 공급이 가능합니다.</p>
                            </div>
                            <div className="benefit-card">
                                <div className="benefit-icon">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="40"
                                        height="40"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                                        <path d="M2 17l10 5 10-5"></path>
                                        <path d="M2 12l10 5 10-5"></path>
                                    </svg>
                                </div>
                                <h3>맞춤형 서비스</h3>
                                <p>고객의 요구에 맞는 맞춤형 상품 구성이 가능합니다.</p>
                            </div>
                        </div>

                        <form className="b2b-form" onSubmit={handleSubmit}>
                            <h2>상담 신청</h2>
                            <p className="form-notice">* 표시는 필수 입력 항목입니다.</p>

                            <div className="form-grid">
                                <div className="form-group">
                                    <label htmlFor="name">
                                        <span className="required">*</span> 이름
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="이름을 입력하세요"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="position">
                                        <span className="required">*</span> 직함 및 직책
                                    </label>
                                    <input
                                        type="text"
                                        id="position"
                                        name="position"
                                        value={formData.position}
                                        onChange={handleChange}
                                        required
                                        placeholder="직함 및 직책을 입력하세요"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="businessType">
                                        <span className="required">*</span> 기관 및 사업유형
                                    </label>
                                    <select
                                        id="businessType"
                                        name="businessType"
                                        value={formData.businessType}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">선택해주세요</option>
                                        <option value="restaurant">식당/레스토랑</option>
                                        <option value="cafe">카페/베이커리</option>
                                        <option value="hotel">호텔/리조트</option>
                                        <option value="company">기업/단체급식</option>
                                        <option value="retail">소매/유통</option>
                                        <option value="other">기타</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="businessName">
                                        <span className="required">*</span> 기관 및 사업명
                                    </label>
                                    <input
                                        type="text"
                                        id="businessName"
                                        name="businessName"
                                        value={formData.businessName}
                                        onChange={handleChange}
                                        required
                                        placeholder="기관 및 사업명을 입력하세요"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">
                                        <span className="required">*</span> 연락처
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="연락처를 입력하세요"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">
                                        <span className="required">*</span> 이메일
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="이메일을 입력하세요"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="region1">
                                        <span className="required">*</span> 지역(시/도)
                                    </label>
                                    <select id="region1" name="region1" value={formData.region1} onChange={handleChange} required>
                                        <option value="">선택해주세요</option>
                                        <option value="seoul">서울특별시</option>
                                        <option value="busan">부산광역시</option>
                                        <option value="daegu">대구광역시</option>
                                        <option value="incheon">인천광역시</option>
                                        <option value="gwangju">광주광역시</option>
                                        <option value="daejeon">대전광역시</option>
                                        <option value="ulsan">울산광역시</option>
                                        <option value="sejong">세종특별자치시</option>
                                        <option value="gyeonggi">경기도</option>
                                        <option value="gangwon">강원도</option>
                                        <option value="chungbuk">충청북도</option>
                                        <option value="chungnam">충청남도</option>
                                        <option value="jeonbuk">전라북도</option>
                                        <option value="jeonnam">전라남도</option>
                                        <option value="gyeongbuk">경상북도</option>
                                        <option value="gyeongnam">경상남도</option>
                                        <option value="jeju">제주특별자치도</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="region2">
                                        <span className="required">*</span> 지역(시/군/구)
                                    </label>
                                    <select id="region2" name="region2" value={formData.region2} onChange={handleChange} required>
                                        <option value="">선택해주세요</option>
                                        <option value="sample1">샘플 지역1</option>
                                        <option value="sample2">샘플 지역2</option>
                                        <option value="sample3">샘플 지역3</option>
                                    </select>
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="detailAddress">
                                        <span className="required">*</span> 세부지역
                                    </label>
                                    <input
                                        type="text"
                                        id="detailAddress"
                                        name="detailAddress"
                                        value={formData.detailAddress}
                                        onChange={handleChange}
                                        required
                                        placeholder="세부 주소를 입력하세요"
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="inquiry">상담내용</label>
                                    <textarea
                                        id="inquiry"
                                        name="inquiry"
                                        value={formData.inquiry}
                                        onChange={handleChange}
                                        rows="6"
                                        placeholder="로컬팜과의 거래를 원하시는 품목 및 수량 정보를 자세히 적어주세요. 담당자 배정 후 추가 상담이 진행됩니다."
                                    ></textarea>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="password">비밀번호</label>
                                    <input
                                        type="password"
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="문의 확인용 비밀번호"
                                    />
                                </div>

                                <div className="form-group full-width file-upload">
                                    <label>파일첨부</label>
                                    <div className="file-input-container">
                                        <input
                                            type="text"
                                            readOnly
                                            value={fileName}
                                            placeholder="파일을 선택해주세요"
                                            className="file-name"
                                        />
                                        <label htmlFor="file" className="file-button">
                                            파일찾기
                                        </label>
                                        <input
                                            type="file"
                                            id="file"
                                            name="file"
                                            onChange={handleFileChange}
                                            className="hidden-file-input"
                                        />
                                    </div>
                                    <p className="file-notice">
                                        *이미지 파일(JPG, PNG, GIF), 문서 파일(PDF, HWP, DOC, PPT)만 파일첨부가 가능합니다.
                                    </p>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="submit-button">
                                    상담 신청하기
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="b2b-partners">
                        <h2>주요 거래처</h2>
                        <div className="partners-grid">
                            <div className="partner">
                                <div className="partner-logo">A</div>
                                <p>A 호텔</p>
                            </div>
                            <div className="partner">
                                <div className="partner-logo">B</div>
                                <p>B 레스토랑</p>
                            </div>
                            <div className="partner">
                                <div className="partner-logo">C</div>
                                <p>C 기업</p>
                            </div>
                            <div className="partner">
                                <div className="partner-logo">D</div>
                                <p>D 마트</p>
                            </div>
                            <div className="partner">
                                <div className="partner-logo">E</div>
                                <p>E 카페</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default B2BForm
