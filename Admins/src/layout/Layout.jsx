import Footer from "../components/Footer"
import Header from "../components/Header"

const Layout = ({children}) => {
  return (
    <div className="bg-green-100 w-full h-screen">
        <Header/>
        <div className="min-h-screen w-full container mx-auto">{children}</div>
        <Footer/>
    </div>
  )
}

export default Layout