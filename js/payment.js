
document.addEventListener("DOMContentLoaded",()=>{
  if(document.body.dataset.page!=="payment")return;

  const user=getUserData(), contribution=getContributionData(), transaction=getTransactionData();
  if(!user||!contribution||!transaction){location.href="index.html";return}

  const money=n=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);
  const typeLabel=contribution.type==="partnership"?"Partnership":"Sponsorship";

  document.querySelector("[data-pay-name]").textContent=user.fullName;
  document.querySelector("[data-pay-email]").textContent=user.email;
  document.querySelector("[data-pay-type]").textContent=typeLabel;
  document.querySelector("[data-pay-amount]").textContent=money(contribution.amount);
  document.querySelector("[data-pay-ref]").textContent=transaction.txRef;

  document.querySelector("[data-bank-name]").textContent=EQUIP50_CONFIG.bankName;
  document.querySelector("[data-account-name]").textContent=EQUIP50_CONFIG.accountName;
  document.querySelector("[data-account-number]").textContent=EQUIP50_CONFIG.accountNumber;
  document.querySelector("[data-transfer-instructions]").textContent=EQUIP50_CONFIG.transferInstructions;

  const methods=document.querySelectorAll(".method");
  const bankPanel=document.querySelector("[data-bank-panel]");
  const payButton=document.querySelector("[data-pay]");
  const alert=document.querySelector("[data-payment-alert]");

  methods.forEach(method=>{
    method.addEventListener("click",()=>{
      methods.forEach(m=>m.classList.remove("selected"));
      method.classList.add("selected");
      const transfer=method.dataset.method==="transfer";
      bankPanel.classList.toggle("show",transfer);
      payButton.textContent=transfer?"I Have Completed the Transfer":"Pay Online with Flutterwave";
    });
  });

  document.querySelector("[data-copy]").addEventListener("click",async()=>{
    try{
      await navigator.clipboard.writeText(EQUIP50_CONFIG.accountNumber);
      document.querySelector("[data-copied]").classList.add("show");
      setTimeout(()=>document.querySelector("[data-copied]").classList.remove("show"),2200);
    }catch{
      alert.textContent="Copy was blocked. Please copy the account number manually.";
      alert.className="alert error show";
    }
  });

  payButton.addEventListener("click",()=>{
    const method=document.querySelector(".method.selected")?.dataset.method;

    if(method==="transfer"){
      savePaymentResult({
        status:"bank_transfer_pending",
        tx_ref:transaction.txRef,
        transaction_id:"",
        amount:contribution.amount,
        currency:"NGN",
        method:"bank_transfer",
        paidAt:new Date().toISOString()
      });
      location.href="payment-success.html";
      return;
    }

    if(EQUIP50_CONFIG.flutterwavePublicKey==="FLWPUBK_TEST-e320157d03db6bb088fea1c5359c3356-X"){
      alert.textContent="Flutterwave is not configured yet. Add your public key in js/main.js.";
      alert.className="alert error show";
      return;
    }

    if(typeof FlutterwaveCheckout!=="function"){
      alert.textContent="Flutterwave checkout could not be loaded.";
      alert.className="alert error show";
      return;
    }

    FlutterwaveCheckout({
      public_key:EQUIP50_CONFIG.flutterwavePublicKey,
      tx_ref:transaction.txRef,
      amount:contribution.amount,
      currency:"NGN",
      payment_options:"card,banktransfer,ussd",
      customer:{email:user.email,phone_number:user.phone,name:user.fullName},
      customizations:{
        title:"Equip50 Initiative",
        description:typeLabel+" contribution",
        logo:EQUIP50_CONFIG.logo
      },
      meta:[{metaname:"contribution_type",metavalue:typeLabel}],
      callback:function(payment){
        savePaymentResult({
          status:payment.status||"successful",
          tx_ref:payment.tx_ref||transaction.txRef,
          transaction_id:payment.transaction_id||"",
          amount:contribution.amount,
          currency:"NGN",
          method:"flutterwave",
          paidAt:new Date().toISOString()
        });
        location.href="payment-success.html";
      },
      onclose:function(){}
    });
  });
});
