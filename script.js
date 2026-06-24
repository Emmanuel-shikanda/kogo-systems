//nav-bar down 

const navBar = document.getElementsByClassName("nav-bar")[0];
const menuIcon= document.getElementsByClassName("menu")[0];
let open = false;

menuIcon.addEventListener("click",function(){

    if(open===false){
        navBar.style="top:70px";
        menuIcon.src="img/icons8-close-100 (2).png";
        open=true;
    }
   else{
    navBar.style="top:-500px";
    menuIcon.src="img/icons8-hamburger-menu-100.png";
    open=false;
   }

});


//errors detector

const myForm = document.getElementById("myForm");

 
 myForm.addEventListener("submit", function (event) {

  const name = document.getElementById("name").value.trim();
  const nameLbl = document.getElementById("namelbl");

  const business = document.getElementById("business-type").value;
  const businessLbl = document.getElementById("businessTypelbl");

  const more = document.getElementById("more").value.trim();
  const morelbl = document.getElementById("morelbl");

  // Reset labels
  nameLbl.textContent = "your name";
  businessLbl.textContent = "business type";
  morelbl.textContent = "what do you need";

  let isValid = true;

  // Name checks
  if (name === "") {
    nameLbl.textContent = "Please enter your name";
    isValid = false;
  } else if (!/^[a-zA-Z\s]+$/.test(name)) {
    nameLbl.textContent = "Name should contain only letters and spaces";
    isValid = false;
  }

  // Business type check
  if (business === "") {
    businessLbl.textContent = "Please select your business type";
    isValid = false;
  }

  // Message checks
  if (more === "") {
    morelbl.textContent = "Please enter your message";
    isValid = false;
  } else if (more.length < 70) {
    morelbl.textContent = `Message should be at least 70 characters (${more.length}/70)`;
    isValid = false;
  }

  if (!isValid) {     
    event.preventDefault();
  }

});








