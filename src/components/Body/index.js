import './index.css'

const Body = props => {
  const {showContent, showLeftNavbar, showRightNavbar} = props
  return (
    <div className="body-container">
      {showLeftNavbar ? (
        <div className="left-nav">
          <h3>Left Navbar Menu</h3>
          <ul>
            <li>Item 1</li>
            <li>Item 2</li>
            <li>Item 3</li>
            <li>Item 4</li>
          </ul>
        </div>
      ) : (
        <></>
      )}
      {showContent ? (
        <div className="content-card">
          <h3>Content</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            elusamood tempor Lorem ipsum dolor sit amet, consectetur adipiscing
            elit, sed do elusamood tempor <br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            elusamood tempor
          </p>
        </div>
      ) : (
        <></>
      )}
      {showRightNavbar ? (
        <div className="right-nav">
          <h3>Right Navbar</h3>
          <div className="adbox-container">
            <div className="ad-box">AD 1</div>
            <div className="ad-box">AD 1</div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  )
}
export default Body
