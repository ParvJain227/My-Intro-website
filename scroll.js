export const initscroll= ()=>{
  let observer = new IntersectionObserver((entries,obs)=>{
    for(let entry of entries){
      if(entry.isIntersecting === true){
        entry.target.classList.add("boxshow");
        obs.unobserve(entry.target);
      }
    }
  });
  let toreveal=document.querySelectorAll(".boxhide");
  for(let element of toreveal){
    observer.observe(element);
  }
};