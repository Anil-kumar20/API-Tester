// src/data/collections.js
const collections = {
  user: {
    list: {
      title: "List Users",
      method: "GET",
      url: "https://jsonplaceholder.typicode.com/users",
      headers: {},
      params: {},
      body: ""
    },
    create: {
      title: "Create User",
      method: "POST",
      url: "https://jsonplaceholder.typicode.com/users",
      headers: { "Content-Type": "application/json" },
      params: {},
      body: JSON.stringify({ name: "John Doe", email: "john@mail.com" }, null, 2)
    }
  },

  order: {
    list: {
      title: "List Orders",
      method: "GET",
      url: "https://jsonplaceholder.typicode.com/todos",
      headers: {},
      params: {},
      body: ""
    }
  },

  auth: {
    login: {
      title: "Login",
      method: "POST",
      url: "https://reqres.in/api/login",
      headers: { "Content-Type": "application/json" },
      params: {},
      body: JSON.stringify({ email: "eve@reqres.in", password: "secret" }, null, 2)
    },
    register: {
      title: "Register",
      method: "POST",
      url: "https://reqres.in/api/register",
      headers: { "Content-Type": "application/json" },
      params: {},
      body: JSON.stringify({ email: "eve@reqres.in", password: "secret" }, null, 2)
    }
  }
};

export default collections;
