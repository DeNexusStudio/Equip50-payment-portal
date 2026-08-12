
document.addEventListener("DOMContentLoaded",()=>{
  if(document.body.dataset.page!=="contribution")return;

  const user=requireUserData();
  if(!user)return;

  const typeLabel=user.contributionType==="partnership"?"Partnership":"Sponsorship";
  const amountSelect=document.querySelector("#contributionAmount");
  const customWrap=document.querySelector("#customAmountWrap");
  const customInput=document.querySelector("#customAmount");
  const amountDisplay=document.querySelector("[data-selected-amount]");
  const error=document.querySelector("[data-amount-error]");
  let amount=null;

  const money=n=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);

  document.querySelector("[data-summary-name]").textContent=user.fullName;
  document.querySelector("[data-summary-email]").textContent=user.email;
  document.querySelector("[data-summary-type]").textContent=typeLabel;

  function refresh(){
    amountDisplay.textContent=amount?money(amount):"—";
  }

  amountSelect.addEventListener("change",()=>{
    if(amountSelect.value==="custom"){
      customWrap.style.display="block";
      amount=Number(customInput.value)||null;
      customInput.focus();
    }else{
      customWrap.style.display="none";
      customInput.value="";
      amount=Number(amountSelect.value)||null;
    }
    error.style.display="none";
    refresh();
  });

  customInput.addEventListener("input",()=>{
    amount=Number(customInput.value)||null;
    error.style.display="none";
    refresh();
  });

  document.querySelector("[data-continue]").addEventListener("click",()=>{
    if(!amount || amount<1000){
      error.textContent="Select an amount or enter at least ₦1,000 for a custom contribution.";
      error.style.display="block";
      return;
    }

    const txRef="EQUIP50-"+new Date().toISOString().slice(0,10).replaceAll("-","")+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
    saveContributionData({type:user.contributionType,amount,currency:"NGN"});
    saveTransactionData({txRef,createdAt:new Date().toISOString()});
    location.href="payment.html";
  });
});
