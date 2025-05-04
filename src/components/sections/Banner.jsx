"use client"

import { useState, useEffect } from "react"
import "../../styles/components/sections/Banner.css"

const bannerData = [
    {
        id: 1,
        title: "로컬푸드를 기억해주세요!",
        description: "유기농, 제철, 친환경 과일, 농부의 정성까지 오늘도 건강하게 시작하세요.",
        tags: ["#지구를위한한끼", "#로컬푸드사랑"],
        image: "/",
        color: "#e8f5e9",
    },
    {
        id: 2,
        title: "당신이 먹는 음식, 어디서 왔는지 아시나요?",
        description: "지역 농부들이 정성껏 키운 신선한 농산물을 만나보세요.",
        tags: ["#신선한로컬푸드", "#농부의정성"],
        image: "/placeholder.svg?height=400&width=800",
        color: "#e3f2fd",
    },
    {
        id: 3,
        title: "로컬푸드로 건강한 식탁을 차려보세요",
        description: "신선함과 건강함을 한 번에, 지역 농산물로 차리는 건강한 한 끼",
        tags: ["#건강한식탁", "#로컬푸드"],
        image: "/placeholder.svg?height=400&width=800",
        color: "#fff8e1",
    },
]

const Banner = () => {
    const [currentBanner, setCurrentBanner] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % bannerData.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    const handleDotClick = (index) => {
        setCurrentBanner(index)
    }

    return (
        <div className="banner-container">
            <div className="banner-slider" style={{ transform: `translateX(-${currentBanner * 100}%)` }}>
                {bannerData.map((banner) => (
                    <div key={banner.id} className="banner-slide" style={{ backgroundColor: banner.color }}>
                        <div className="banner-content">
                            <h2>{banner.title}</h2>
                            <p>{banner.description}</p>
                            <div className="banner-tags">
                                {banner.tags.map((tag, index) => (
                                    <span key={index} className="tag">
                    {tag}
                  </span>
                                ))}
                            </div>
                        </div>
                        <div className="banner-image">
                            <img src={banner.image || "/placeholder.svg"} alt={banner.title} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="banner-dots">
                {bannerData.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentBanner ? "active" : ""}`}
                        onClick={() => handleDotClick(index)}
                    />
                ))}
            </div>
        </div>
    )
}

export default Banner
