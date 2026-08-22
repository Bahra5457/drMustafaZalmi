
  let fullName= document.querySelector("#fullNameId")
  let emaill=document.querySelector("#emailId")
  let sub =document.querySelector("#subjectId")
  let msg= document.querySelector("#messageId")
  let submitContact=document.querySelector("#submitContact")
  let secssErrorContactTxt=document.querySelector("#secssErrorContactTxt")

submitContact.addEventListener("click",()=>{

  if(fullName.value==="" || emaill.value==="" || sub.value==="" || msg.value==="")
  
 {
  secssErrorContactTxt.innerHTML=" Please fill in all fields";
  secssErrorContactTxt.style.color = "red";
 }

 else
 {
  secssErrorContactTxt.innerHTML="Your message has been submitted successfully!";
  secssErrorContactTxt.style.color = "green";
}
 event.preventDefault()
})  
  
