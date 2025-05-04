import "../../styles/components/layout/Footer.css"

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-logo">
                        <h2>로컬푸드</h2>
                        <p>신선한 로컬푸드를 당신의 식탁으로</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-link-group">
                            <h3>쇼핑하기</h3>
                            <ul>
                                <li>
                                    <a href="/category/vegetable">채소</a>
                                </li>
                                <li>
                                    <a href="/category/fruit">과일</a>
                                </li>
                                <li>
                                    <a href="/category/grain">곡물</a>
                                </li>
                                <li>
                                    <a href="/category/processed">가공식품</a>
                                </li>
                            </ul>
                        </div>

                        <div className="footer-link-group">
                            <h3>고객센터</h3>
                            <ul>
                                <li>
                                    <a href="/faq">자주 묻는 질문</a>
                                </li>
                                <li>
                                    <a href="/contact">1:1 문의</a>
                                </li>
                                <li>
                                    <a href="/shipping">배송 안내</a>
                                </li>
                                <li>
                                    <a href="/return">교환/반품 안내</a>
                                </li>
                            </ul>
                        </div>

                        <div className="footer-link-group">
                            <h3>회사 소개</h3>
                            <ul>
                                <li>
                                    <a href="/src/pages/About">로컬팜 소개</a>
                                </li>
                                <li>
                                    <a href="/farmers">농부 소개</a>
                                </li>
                                <li>
                                    <a href="/news">뉴스룸</a>
                                </li>
                                <li>
                                    <a href="/careers">채용 정보</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-info">
                        <p>상호명: (주)바로팜 | 대표: 노종민 | 사업자등록번호: 123-45-67890</p>
                        <p>주소: 서울특별시 노원구 덕릉로 123 | 통신판매업신고: 제2025-서울노원-1234호</p>
                        <p>고객센터: 1234-5678 (평일 09:00 ~ 18:00, 주말/공휴일 휴무)</p>
                    </div>

                    <div className="footer-social">
                        <a href="https://facebook.com" aria-label="페이스북">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                            </svg>
                        </a>
                        <a href="https://instagram.com" aria-label="인스타그램">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                        </a>
                        <a href="https://youtube.com" aria-label="유튜브">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                            </svg>
                        </a>
                    </div>
                </div>

                <div className="copyright">
                    <p>&copy; 2025 로컬팜. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
