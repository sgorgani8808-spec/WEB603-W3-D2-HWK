import React from "react";
import UpdateList from "./UpdateList";
import "bootstrap/dist/css/bootstrap.min.css";

function Lists(props) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Author</th>
          <th>Update</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {props.alldata.map((element) => (
          <tr key={element.id}>
            <td>{element.id}</td>
            <td>{element.title}</td>
            <td>{element.author}</td>
            <td>
              <UpdateList
                elementId={element.id}
                singledata={props.singledata}
                getList={props.getList}
                updateList={props.updateList}
                handleChange={props.handleChange}
              />
            </td>
            <td></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Lists;