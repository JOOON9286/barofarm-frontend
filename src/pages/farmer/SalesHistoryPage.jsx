import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import FarmerSalesHistory from "../farmer/FarmerSalesHistory"
import "../../App.css"


function SalesHistoryPage() {
    return (
        <div className="App">
            <Header />
            <main className="farmer-main">
                <FarmerSalesHistory />
            </main>
            <Footer />
        </div>
    )
}

export default SalesHistoryPage
