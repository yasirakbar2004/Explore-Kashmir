import { Component } from "react";

class Senddata extends Component {
  constructor() {
    super();
    this.state = {
      name: "",
      email: "",
      subject: "",
      message: "",
      errors: {}
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    let errors = { ...this.state.errors };

    // NAME validation
    if (name === "name" && /[0-9]/.test(value)) {
      errors.name = "Text only";
    } else {
      delete errors[name];
    }

    // EMAIL validation
    if (name === "email") {
      if (!value.includes("@") || !value.includes(".")) {
        errors.email = "Enter valid email";
      } else {
        delete errors.email;
      }
    }

    this.setState({ [name]: value, errors });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, subject, message } = this.state;
    let errors = {};

    if (!name) errors.name = "Required field";
    if (!email) errors.email = "Required field";
    if (!subject) errors.subject = "Required field";
    if (!message) errors.message = "Required field";

    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    alert("Message sent successfully ✅");

    this.setState({
      name: "",
      email: "",
      subject: "",
      message: "",
      errors: {}
    });
  };

  render() {
    return this.props.children({
      state: this.state,
      handleChange: this.handleChange,
      handleSubmit: this.handleSubmit
    });
  }
}

export default Senddata;
