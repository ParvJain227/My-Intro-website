export const initcontact=()=>{
  let submitbtn = document.getElementById("submitbtn");
  if(submitbtn!==null){
    submitbtn.addEventListener("click",()=>{
      let namebox=document.getElementById("name");
      let emailbox=document.getElementById("email");
      let messagebox=document.getElementById("message");
      if(namebox.value.trim() === ""){
        alert("Please enter your name!");
        return;
      }
      let emailtext=emailbox.value;
      let atposition = emailtext.indexOf("@");
      let dotposition=emailtext.lastIndexOf(".");
      if(atposition===-1 || dotposition===-1 || atposition>dotposition){
        alert("Please enter a valid email address!");
        return;
      }
      if(messagebox.value.trim() === ""){
        alert("Please write a message!");
        return;
      }
      document.getElementById("contactform").style.display="none";
      document.getElementById("successmsg").style.display="block";
    });
  }
};