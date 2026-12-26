// Frontend script for Web-Dev project
// Author: Sandeep Kumar Jha (2023wd86063)

const appName = "Web-Dev Frontend";
const users = ["Admin", "Developer", "Tester"];

function greetUser(name) {
    return "Welcome to " + appName + ", " + name + "!";
}

function showUsers() {
    users.forEach(function (user, index) {
        console.log((index + 1) + ". " + greetUser(user));
    });
}

console.log("Frontend loaded successfully");
showUsers();
