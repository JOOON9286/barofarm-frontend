// src/pages/Home.jsx
import Header from "../components/layout/Header"
import Banner from "../components/sections/Banner"
import ProductList from "../components/sections/ProductList"
import Features from "../components/sections/Features"
import Footer from "../components/layout/Footer"
import "../App.css"
import ProductDetail from "./ProductDetail";

function Home() {
    return (
        <div className="App">
            <Header />
            <main>
                <Banner />
                <Features />
                <ProductList />
            </main>
            <Footer />
        </div>
    )
}

export default Home
