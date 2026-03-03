const movies = [
 {id:1, title:"Matrix", genre:"sci-fi", img:"https://via.placeholder.com/200x300"},
 {id:2, title:"Incepcja", genre:"sci-fi", img:"https://via.placeholder.com/200x300"},
 {id:3, title:"Avengers", genre:"akcja", img:"https://via.placeholder.com/200x300"},
 {id:4, title:"Deadpool", genre:"komedia", img:"https://via.placeholder.com/200x300"}
];

function login() {
  const name = document.getElementById("username").value;
  if(name){
    localStorage.setItem("user", name);
    startApp();
  }
}

function logout(){
  localStorage.removeItem("user");
  location.reload();
}

function startApp(){
  document.getElementById("loginScreen").style.display="none";
  document.getElementById("app").style.display="block";
  document.getElementById("userDisplay").innerText =
    localStorage.getItem("user");
  renderMovies(movies);
}

function renderMovies(list){
  const box = document.getElementById("movies");
  box.innerHTML="";
  list.forEach(m=>{
    box.innerHTML += `
      <div class="movie">
        <img src="${m.img}" width="100%">
        <h3>${m.title}</h3>
        <p>${m.genre}</p>
      </div>
    `;
  });
}

if(localStorage.getItem("user")) startApp();
