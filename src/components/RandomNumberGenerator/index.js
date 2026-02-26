// Write your code here
import {Component} from 'react'
import './index.css'

class RandomNumGenerator extends Component {
  state = {count: 0}

  changeNumber = () => {
    const getRandom = Math.ceil(Math.random() * 100)

    this.setState({count: getRandom})
  }

  render() {
    const {count} = this.state

    return (
      <div>
        <div>
          <h1>Random Number</h1>
          <p>Generate a random number in the range of 0 to 100</p>
          <button type="button" onClick={this.changeNumber}>
            Generate
          </button>
          <p>{count}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumGenerator
