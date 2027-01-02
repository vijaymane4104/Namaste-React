import User from "./User";
import UserClass from "./UserClass";
import { Component } from "react";

class About extends Component {
  constructor(props) {
    super(props);
    console.log("Parent class constructor");
  }
  componentDidMount() {
    console.log("Parent Did Mount");
  }
  render() {
    console.log("Parent class Render");
    return (
      <div className="about">
        About
        <h1>Namaste react About Us</h1>
        <UserClass name={"first"} location={"Mumbai"} />
        <UserClass name={"second"} location={"US"} />
      </div>
    );
  }
}

export default About;
