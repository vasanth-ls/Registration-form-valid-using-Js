var registerform=document.querySelector(".registerform");
var username=document.getElementById("username");
var email=document.getElementById("email");
var password=document.getElementById("password");
var confirmpassword=document.getElementById("confirmpassword");
var usernameerror=document.getElementById("usernameerror");
var emailerror=document.getElementById("emailerror");
var passworderror=document.getElementById("passworderror");
var confirmpassworderror=document.getElementById("confirmpassworderror");
registerform.addEventListener("submit" ,function(event){
    // entha line eathukuna eippo nama name email kudhutha summa namma subit pannom na eippo refresh airuam page refresh agakudathu nama task  ennathu atnahvalues pura valid panrathu tha registervalid form nu name vachurkom so antha value refesh aga kudathunra nala nama eippo prevent function vachurukom

    event.preventDefault();
    //eippo nama logically think panna username enter panrunu vachupom pannitaru na no proble oru vela user input pannalana anga error message show pannuam first then user enterpanniruvaru apo thirmbo antha error message clar pannauam 
    //eippo nama logically think panna username enter panrunu vachupom pannitaru na no proble oru vela user input pannalana anga error message show pannuam first then user enterpanniruvaru apo thirmbo antha error message clar pannauam
    usernameerror.textContent="";
   
    if(username.value.trim()===""){
        usernameerror.textContent="Username is reqired";
    }
    emailerror.textContent="";
    if(email.value.trim()===""){
        emailerror.textContent="Email is required is correct format";
    }
    passworderror.textContent="";
    if(password.value.length<6){
        passworderror.textContent="password at least enter 6 number";
    }
    confirmpassworderror.textContent="";
    if(confirmpassword.value===""){
        confirmpassworderror.textContent="Enter the confirmpassword";
    }
    else if(password.value!==confirmpassword.value){
        confirmpassworderror.textContent="password do not match";

    }
    






})
