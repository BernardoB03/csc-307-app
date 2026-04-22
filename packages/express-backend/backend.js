import express from "express";
import cors from "cors";

import userService from "./services/user-services.js";

import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const { MONGO_CONNECTION_STRING } = process.env;

mongoose.set("debug", true);
mongoose
  .connect(MONGO_CONNECTION_STRING + "users") // connect to Db "users"
  .catch((error) => console.log(error));

const app = express();
const port = 8000;


app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});



app.get("/users", (req, res) => {
  const name = req.query["name"];
  const job = req.query["job"];
  userService
    .getUsers(name, job)
    .then((result) => {
      res.send({ users_list: result });
    })
    .catch((error) => {
      console.log(error);
      res.status(500).send("An error ocurred in the server.");
  });
});


app.get("/users/:id", (req, res) => {
  const id = req.params["id"]; //or req.params.id
  userService.findUserById(id)
    .then((result) => {
      if (result === undefined || result === null)
        res.status(404).send("Resource not found.");
      else res.send({ users_list: result });
    });
});



app.post("/users", (req, res) => {
  const userToAdd = req.body;
  userService.addUser(userToAdd).then((savedUser) => {
    if (savedUser) res.status(201).send(savedUser);
    else res.status(500).end();
  });
});

const deleteUser = (id) => {
  users["users_list"] = users["users_list"].filter(user => user["id"] !== id);
}

app.delete("/users/:id", (req, res) => {
  const userToDel = req.params["id"];
  let result = findUserById(userToDel);
  if (result === undefined) {
      res.status(404).send("Resource not found.");
  } else {
    deleteUser(userToDel);
    res.status(204).send();
  }

});

app.listen(port, () => {
  console.log(
    `Example app listening at http://localhost:${port}`
  );
});
