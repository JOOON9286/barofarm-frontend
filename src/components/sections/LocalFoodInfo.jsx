import "../../styles/components/sections/LocalFoodInfo.css"

const LocalFoodInfo = () => {
    const benefits = [
        {
            id: 1,
            title: "신선함",
            subtitle: "신선한 식재료",
            icon: (
                <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g transform="translate(25, 25)">
                        <path
                            d="M60 10C80 20 90 50 70 80C50 110 10 100 5 70C0 40 40 0 60 10Z"
                            fill="#8BC34A"
                            stroke="#689F38"
                            strokeWidth="2"
                        />
                        <path
                            d="M40 30C50 35 55 50 45 65C35 80 15 75 12.5 60C10 45 30 25 40 30Z"
                            fill="#AED581"
                            stroke="#689F38"
                            strokeWidth="2"
                        />
                        <path d="M30 40L60 20M40 50L70 30M50 60L80 40" stroke="white" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="20" cy="80" r="15" fill="#8BC34A" />
                        <path d="M20 65V95M5 80H35" stroke="white" strokeWidth="2" />
                        <circle cx="70" cy="80" r="15" fill="#F44336" />
                    </g>
                </svg>
            ),
        },
        {
            id: 2,
            title: "환경보호",
            subtitle: "장거리 운송이 멈춰",
            icon: (
                <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g transform="translate(25, 25)">
                        <circle cx="50" cy="50" r="40" fill="#64B5F6" />
                        <circle cx="40" cy="40" r="2" fill="black" />
                        <circle cx="60" cy="40" r="2" fill="black" />
                        <path d="M50 50C53 53 47 53 50 50Z" stroke="black" strokeWidth="1" />
                        <path d="M20 10C15 15 25 25 30 20C35 15 25 5 20 10Z" fill="#AED581" stroke="#689F38" strokeWidth="1" />
                        <path d="M70 10C65 15 75 25 80 20C85 15 75 5 70 10Z" fill="#AED581" stroke="#689F38" strokeWidth="1" />
                        <path d="M10 30C5 35 15 45 20 40C25 35 15 25 10 30Z" fill="#AED581" stroke="#689F38" strokeWidth="1" />
                        <path d="M80 30C75 35 85 45 90 40C95 35 85 25 80 30Z" fill="#AED581" stroke="#689F38" strokeWidth="1" />
                        <path d="M95 60C100 55 90 45 85 50C80 55 90 65 95 60Z" fill="#AED581" stroke="#689F38" strokeWidth="1" />
                        <path d="M0 50C30 30 70 30 100 50" stroke="#FFECB3" strokeWidth="10" strokeLinecap="round" />
                    </g>
                </svg>
            ),
        },
        {
            id: 3,
            title: "지역경제",
            subtitle: "지역 경제 활성화",
            icon: (
                <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g transform="translate(25, 25)">
                        <rect x="20" y="70" width="60" height="20" fill="#795548" />
                        <rect x="10" y="60" width="80" height="10" fill="#8D6E63" />
                        <rect x="30" y="50" width="10" height="10" fill="#8D6E63" />
                        <rect x="50" y="50" width="10" height="10" fill="#8D6E63" />
                        <rect x="70" y="50" width="10" height="10" fill="#8D6E63" />
                        <path d="M50 50C50 30 65 20 80 30C75 15 60 10 50 20C40 10 25 15 20 30C35 20 50 30 50 50Z" fill="#8BC34A" />
                        <circle cx="50" cy="30" r="15" fill="#FFCDD2" />
                        <circle cx="50" cy="25" r="10" fill="#EF9A9A" />
                        <rect x="40" y="35" width="20" height="15" fill="#FFCDD2" />
                        <path d="M45 40H55M45 45H55" stroke="#EF9A9A" strokeWidth="1" />
                        <path d="M30 35C25 30 30 20 40 25" stroke="#A5D6A7" strokeWidth="2" />
                        <rect x="40" y="15" width="10" height="5" fill="#F44336" />
                    </g>
                </svg>
            ),
        },
        {
            id: 4,
            title: "안전먹거리",
            subtitle: "안전한 먹거리",
            icon: (
                <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g transform="translate(25, 25)">
                        <path d="M20 30C10 40 10 60 20 70C30 80 70 80 80 70C90 60 90 40 80 30C70 20 30 20 20 30Z" fill="#D7CCC8" />
                        <path d="M30 40C25 45 25 55 30 60C35 65 65 65 70 60C75 55 75 45 70 40C65 35 35 35 30 40Z" fill="#EFEBE9" />
                        <circle cx="40" cy="45" r="10" fill="#FF9800" />
                        <path d="M40 40L45 50L35 50L40 40Z" fill="#E65100" />
                        <rect x="55" y="40" width="5" height="15" rx="2.5" fill="#4CAF50" />
                        <path d="M55 40C55 35 65 35 65 40C65 45 55 45 55 40Z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="1" />
                        <circle cx="35" cy="60" r="5" fill="#F44336" />
                    </g>
                </svg>
            ),
        },
    ]

    return (
        <div className="local-food-container">
            <h1 className="local-food-title">로컬푸드란?</h1>

            <div className="local-food-description">
                <p>로컬푸드란 장거리 운송을 거치지 않은 지역에서 자란 먹거리 뜻합니다.</p>
                <p>같은 지역에서 생산되고 소비되기 때문에 장점이 많습니다.</p>
            </div>

            <div className="benefits-container">
                {benefits.map((benefit) => (
                    <div key={benefit.id} className="benefit-card">
                        <div className="benefit-icon">{benefit.icon}</div>
                        <h3 className="benefit-title">{benefit.title}</h3>
                        <p className="benefit-subtitle">{benefit.subtitle}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LocalFoodInfo
