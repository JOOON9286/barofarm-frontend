import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import ProductEditForm from "./ProductEditForm"
import "../../App.css"

function ProductEditPage() {
    return (
        <div className="App">
            <Header />
            <main className="farmer-main">
                <ProductEditForm />
            </main>
            <Footer />
        </div>
    )
}

export default ProductEditPage
