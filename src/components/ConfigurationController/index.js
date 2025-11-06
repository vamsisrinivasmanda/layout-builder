import './index.css'

const ConfigurationController = props => {
  const {
    showContent,
    showLeftNavbar,
    showRightNavbar,
    contextChange,
    leftnavChange,
    rightnavChange,
  } = props

  const onToggleShowContent = event => {
    contextChange(event.target.value)
  }

  const onToggleShowLeftNavbar = event => {
    console.log('clicked')
    leftnavChange(event.target.value)
  }

  const onToggleShowRightNavbar = event => {
    console.log('clicked')
    rightnavChange(event.target.value)
  }

  return (
    <div className="controller-container">
      <h1 className="heading">Layout</h1>
      <div className="input-container">
        <div>
          <input
            type="checkbox"
            id="context"
            checked={showContent}
            value={showContent}
            onChange={onToggleShowContent}
          />
          <label htmlFor="context">Context</label>
        </div>
        <div>
          <input
            type="checkbox"
            id="leftnavbar"
            checked={showLeftNavbar}
            onChange={onToggleShowLeftNavbar}
          />
          <label htmlFor="leftnavbar">Left Navbar</label>
        </div>
        <div>
          <input
            type="checkbox"
            id="rightnavbar"
            checked={showRightNavbar}
            onChange={onToggleShowRightNavbar}
          />
          <label htmlFor="rightnavbar">Right Navbar</label>
        </div>
      </div>
    </div>
  )
}

export default ConfigurationController
