export const initfilter=()=>{
  let activetags=[];
  let btns=document.querySelectorAll(".filterbtn");
  let cards=document.querySelectorAll(".projectcard");
  if(btns.length===0)
    return;
  const filtercards=()=>{
    let myurl="projects.html";
    if(activetags.length>0){
      myurl="?tags="+activetags.join(",");
    }
    history.pushState({},"",myurl);
    for(let btn of btns){
      let tag=btn.getAttribute("data-tag");
      if((activetags.length===0&&tag === "all") || activetags.includes(tag)){
        btn.classList.add("active");
      }
      else{
        btn.classList.remove("active");
      }
    }
    for(let card of cards){
      let cardtags=card.getAttribute("data-tags");
      let found=false;
      for(let tag of activetags){
        if(cardtags.includes(tag)){
          found=true;
        }
      }
      if(activetags.length === 0 || found){
        card.style.display="block";
      }
      else{
        card.style.display="none";
      }
    }
  };
  for(let btn of btns){
    btn.addEventListener("click",()=>{
      let clickedtag=btn.getAttribute("data-tag");
      if(clickedtag === "all"){
        activetags=[];
      }
      else if(activetags.includes(clickedtag)){
        let tagindex=activetags.indexOf(clickedtag);
        activetags.splice(tagindex,1);
      }
      else{
        activetags.push(clickedtag);
      }
      filtercards();
    });
  }
  if(document.URL.includes("?tags=")){
    let tagparam = document.URL.split("?tags=")[1];
    activetags = tagparam.split(",");
    filtercards();
  }
};