import React from "react";
import Lists from "./Lists";
import CreateList from "./CreateList";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      alldata: [],
      singledata: {
        id: "",
        title: "",
        author: ""
      }
    };
  }

  getLists = () => {
    this.setState({ loading: true });

    fetch("http://localhost:5000/posts")
      .then((res) => res.json())
      .then((result) => {
        this.setState({
          loading: false,
          alldata: result
        });
      })
      .catch((error) => {
        console.log(error);
        this.setState({ loading: false });
      });
  };

  handleChange = (e) => {
    this.setState({
      singledata: {
        ...this.state.singledata,
        [e.target.name]: e.target.value
      }
    });
  };

  createList = () => {
    fetch("http://localhost:5000/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(this.state.singledata)
    }).then(() => {
      this.setState({
        singledata: {
          id: "",
          title: "",
          author: ""
        }
      });
      this.getLists();
    });
  };

  getList = (event, id) => {
    this.setState(
      {
        singledata: {
          title: "Loading...",
          author: "Loading..."
        }
      },
      () => {
        fetch("http://localhost:5000/posts/" + id)
          .then((res) => res.json())
          .then((result) => {
            this.setState({
              singledata: {
                title: result.title,
                author: result.author ? result.author : ""
              }
            });
          });
      }
    );
  };

  updateList = (event, id) => {
    fetch("http://localhost:5000/posts/" + id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(this.state.singledata)
    })
      .then((res) => res.json())
      .then((result) => {
        this.setState({
          singledata: {
            title: "",
            author: ""
          }
        });
      });

    this.getLists();
  };

  render() {
    const listTable = this.state.loading ? (
      <div>Loading...</div>
    ) : (
      <Lists
        alldata={this.state.alldata}
        singledata={this.state.singledata}
        getList={this.getList}
        updateList={this.updateList}
        handleChange={this.handleChange}
      />
    );

    return (
      <div className="container mt-4">
        <span className="title-bar">
          <button
            type="button"
            className="btn btn-primary"
            onClick={this.getLists}
          >
            Get Lists
          </button>
        </span>

        <CreateList
          allData={this.state.alldata}
          singledata={this.state.singledata}
          handleChange={this.handleChange}
          createList={this.createList}
        />

        <div className="mt-3">{listTable}</div>
      </div>
    );
  }
}

export default App;