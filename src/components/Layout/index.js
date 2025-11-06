import Header from '../Header/index'
import Body from '../Body/index'
import Footer from '../Footer/index'
import './index.css'

const Layout = props => {
  const {showContent, showLeftNavbar, showRightNavbar} = props
  return (
    <div className="layout-container">
      <Header />
      <Body
        showContent={showContent}
        showLeftNavbar={showLeftNavbar}
        showRightNavbar={showRightNavbar}
      />
      <Footer />
    </div>
  )
}

export default Layout
