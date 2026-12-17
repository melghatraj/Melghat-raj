
document.addEventListener("DOMContentLoaded",()=>{
  const date=document.getElementById("today");
  if(date) date.textContent=new Date().toLocaleDateString("hi-IN",{day:"numeric",month:"long",year:"numeric"});
  const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
  const rotator=document.getElementById("tourism-rotator");
  if(rotator){
    const slides=[
      ["चिखलदरा","पहाड़ी पर्यटन और प्राकृतिक दृश्य","tourism.html"],
      ["मेलघाट","प्रकृति, वन क्षेत्र और स्थानीय संस्कृति","tourism.html"],
      ["धार्मिक स्थल","स्थानीय धार्मिक और सांस्कृतिक स्थान","tourism.html"]
    ];
    let i=0;
    const show=()=>{const s=slides[i];rotator.innerHTML=`<div class="tour-slide"><div class="tour-photo">${s[0]}</div><b>${s[1]}</b><a href="${s[2]}">और जानकारी देखें →</a></div>`;i=(i+1)%slides.length;};
    show();setInterval(show,5000);
  }
});
