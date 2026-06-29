const API = "http://localhost:5000/api";

// Register
async function register() {
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      email,
      password,
    }),
  });

  const data = await res.json();

  alert(data.message);

  if (res.ok) {
    window.location = "login.html";
  }
}

// Login
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("user", JSON.stringify(data.user));

    alert("Login Successful");

    window.location = "index.html";
  } else {
    alert(data.message);
  }
}

// Create Post
async function createPost() {
  const content = document.getElementById("postContent").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please Login");
    return;
  }

  await fetch(`${API}/posts`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      userId: user._id,
      username: user.username,
      content,
    }),
  });

  document.getElementById("postContent").value = "";

  loadPosts();
}

// Load Posts
async function loadPosts() {
  const postDiv = document.getElementById("posts");

  if (!postDiv) return;

  const res = await fetch(`${API}/posts`);

  const posts = await res.json();

  postDiv.innerHTML = "";

  posts.forEach((post) => {
    postDiv.innerHTML += `
            <div class="post">
                <h3>${post.username}</h3>
                <p>${post.content}</p>
                <small>❤️ ${post.likes.length} Likes</small><br>
                <small>💬 ${post.comments.length} Comments</small>
            </div>
        `;
  });
}

loadPosts();
