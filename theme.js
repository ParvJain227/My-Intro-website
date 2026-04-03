export const inittheme=()=>{
  let modebtn=document.querySelector("#themebtn");
  let body=document.querySelector("body");
  let currmode=localStorage.getItem("savedtheme");
  if(currmode===null){
    currmode="light";
  }
  body.classList.add("preload");
  if(currmode==="dark"){
    body.classList.add("dark");
    modebtn.innerText="Day Mode";
  }
  else{
    body.classList.remove("dark");
    modebtn.innerText="Night Mode";
  }
  setTimeout(()=>{
    body.classList.remove("preload");
  },10);
  modebtn.addEventListener("click",()=>{
    if(currmode === "light"){
      currmode="dark";
      body.classList.add("dark");
      localStorage.setItem("savedtheme","dark");
      modebtn.innerText="Day Mode";
    }
    else{
      currmode="light";
      body.classList.remove("dark");
      localStorage.setItem("savedtheme","light");
      modebtn.innerText="Night Mode";
    }
  });
};