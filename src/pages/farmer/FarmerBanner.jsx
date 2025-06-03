// import { useState } from "react";
// import CountUp from "react-countup";
// import "../../styles/pages/Farmer/FarmerBanner.css";
//
// const statsData = [
//     { id: 1, title: "이번 주 매출", value: 1250000, unit: "₩" },
//     { id: 2, title: "이번 달 매출", value: 4700000, unit: "₩" },
//     { id: 3, title: "판매된 상품 수", value: 58, unit: "개" }
// ];
//
// const FarmerBanner = () => {
//     const [selectedTab, setSelectedTab] = useState(0);
//
//     return (
//         <div className="farmer-banner-container">
//             {/* 탭 버튼 */}
//             <div className="farmer-banner-tabs">
//                 {statsData.map((stat, index) => (
//                     <button
//                         key={stat.id}
//                         className={`farmer-tab-button ${selectedTab === index ? "active" : ""}`}
//                         onClick={() => setSelectedTab(index)}
//                     >
//                         {stat.title}
//                     </button>
//                 ))}
//             </div>
//
//             {/* 선택된 통계 표시 */}
//             <div className="farmer-banner-slide">
//                 <div className="farmer-banner-content">
//                     <h2>{statsData[selectedTab].title}</h2>
//                     <p>
//                         <CountUp end={statsData[selectedTab].value} duration={2} separator="," />
//                         {statsData[selectedTab].unit}
//                     </p>
//                     <div className="farmer-banner-tags">
//                         <span className="farmer-tag">#바로팜</span>
//                         <span className="farmer-tag">#판매통계</span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };
//
// export default FarmerBanner;