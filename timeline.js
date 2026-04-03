export const inittimeline=()=>{
  let timeline=document.getElementById("academictimeline");
  if(timeline!==null){
    const toggleitem=(targetnode)=>{
      let hdr=null;
      if(targetnode.classList.contains("htheader")===true){
        hdr=targetnode;
      }
      else if(targetnode.parentElement!==null && targetnode.parentElement.classList.contains("htheader")===true){
        hdr=targetnode.parentElement;
      }
      if(hdr===null)return;
      let item=hdr.parentElement;
      let body=item.querySelector(".htbody");
      let wasopen=item.classList.contains("open");
      let allitems=document.querySelectorAll(".htitem");
      for(let i of allitems){
        i.classList.remove("open");
        let itembody=i.querySelector(".htbody");
        if(itembody!==null)
          itembody.setAttribute("aria-expanded","false");
      }
      if(wasopen===false){
        item.classList.add("open");
        body.setAttribute("aria-expanded","true");
      }
    };
    timeline.addEventListener("click",(event)=>{
      toggleitem(event.target);
    });
    timeline.addEventListener("keydown",(event)=>{
      if(event.key==="Enter"){
        toggleitem(event.target);
      }
    });
  }
};