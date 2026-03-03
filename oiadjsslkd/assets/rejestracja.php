<?php

echo $_GET["naw-username"] . "<br>";
echo $_GET["naw-password"] . "<br>";
echo $_GET["naw-re-pasword"] . "<br>";

$login = $_GET["new-username"];
$pass = $_GET["new-password"];
$repass = $_GET["new_re_password"];

if($pass != $repass){
    echo "Hasła nie są takie same";
}

$condom = mysqli_connect("localhost","root","","blog_1kl");

if($condom->errno){
    exit;
}

$sql = "SELECT * FROM users WHERE login=$login";

$result = mysqli_query($condom,$sql);

if(mysqli_num_rows($result>0)){
    echo "Użytkownik o takim loginie już istnieje"
   $condom->close();
    exit;
}

$sql = "INSERT INTO `user` (`id`, `login`, `password`, `nickname`) VALUES (NULL, '', '', ''), (NULL, 'Sasza228', '2933', 'sasza');

