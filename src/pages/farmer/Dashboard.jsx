import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import FarmerBanner from "./FarmerBanner"
import "../../App.css"

function Dashboard() {
    return (
        <div className="App">
            <Header />
            <FarmerBanner /> {/*농부용 배너 컴포넌트 추가 */}



            <Footer />
        </div>
    )
}

export default Dashboard