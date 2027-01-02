import React from "react";
class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      count2: 2,
    };
    console.log(this.props.name + "Child class constructor");
  }
  async componentDidMount() {
    const data = await fetch("https://api.github.com/users/vijaymane4104");
    console.log(this.props.name + "Child Did Mount");
  }
  render() {
    console.log(this.props.name + "Child class Render");
    const { name, location } = this.props;
    return (
      <div className="user-card">
        <h1>Count:{this.state.count}</h1>
        <button
          onClick={() => {
            this.setState({
              count: this.state.count + 1,
            });
          }}
        >
          Count Increase
        </button>
        <h2>Name:{name}</h2>
        <h3>Location:{location}</h3>
        <h4>Contact:@vijaymane856</h4>
      </div>
    );
  }
}
export default UserClass;
