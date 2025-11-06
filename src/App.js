import {Component} from 'react'

import ConfigurationController from './components/ConfigurationController'

import Layout from './components/Layout'

import './App.css'

class App extends Component {
  state = {showContent: true, showLeftNavbar: true, showRightNavbar: true}

  contextChange = () => {
    const {showContent} = this.state
    this.setState({showContent: !showContent})
  }

  leftnavChange = () => {
    const {showLeftNavbar} = this.state
    this.setState({showLeftNavbar: !showLeftNavbar})
  }

  rightnavChange = () => {
    const {showRightNavbar} = this.state
    this.setState({showRightNavbar: !showRightNavbar})
  }

  render() {
    const {showContent, showLeftNavbar, showRightNavbar} = this.state
    console.log(showContent, showLeftNavbar, showRightNavbar)
    return (
      <div>
        <ConfigurationController
          showContent={showContent}
          showLeftNavbar={showLeftNavbar}
          showRightNavbar={showRightNavbar}
          contextChange={this.contextChange}
          leftnavChange={this.leftnavChange}
          rightnavChange={this.rightnavChange}
        />
        <Layout
          showContent={showContent}
          showLeftNavbar={showLeftNavbar}
          showRightNavbar={showRightNavbar}
        />
      </div>
    )
  }
}

export default App
