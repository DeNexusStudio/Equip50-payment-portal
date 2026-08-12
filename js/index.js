
document.addEventListener("DOMContentLoaded", () => {
  if(document.body.dataset.page !== "home") return;

  const form=document.querySelector("#personal-form");

  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid=true;

    form.querySelectorAll("[required]").forEach(input=>{
      const err=input.parentElement.querySelector(".error");
      if(!input.value.trim()){
        input.classList.add("input-error");
        if(err) err.style.display="block";
        valid=false;
      }else{
        input.classList.remove("input-error");
        if(err) err.style.display="none";
      }
    });

    if(form.email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim())){
      form.email.classList.add("input-error");
      form.email.parentElement.querySelector(".error").textContent="Enter a valid email address.";
      form.email.parentElement.querySelector(".error").style.display="block";
      valid=false;
    }

    if(!valid)return;

    saveUserData({
      fullName:form.fullName.value.trim(),
      email:form.email.value.trim(),
      phone:form.phone.value.trim(),
      organization:form.organization.value.trim(),
      country:form.country.value.trim(),
      city:form.city.value.trim(),
      contributionType:form.contributionType.value
    });

    location.href="contribution.html";
  });
});
