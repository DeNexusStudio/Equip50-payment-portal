
document.addEventListener("DOMContentLoaded",()=>{
  if(document.body.dataset.page!=="receipt")return;

  const user=getUserData(), contribution=getContributionData(), transaction=getTransactionData(), payment=getPaymentResult();
  if(!user||!contribution||!transaction||!payment){location.href="index.html";return}

  const money=n=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);
  const typeLabel=contribution.type==="partnership"?"Partnership":"Sponsorship";

  document.querySelector("[data-r-name]").textContent=user.fullName;
  document.querySelector("[data-r-email]").textContent=user.email;
  document.querySelector("[data-r-phone]").textContent=user.phone;
  document.querySelector("[data-r-type]").textContent=typeLabel;
  document.querySelector("[data-r-ref]").textContent=payment.tx_ref||transaction.txRef;
  document.querySelector("[data-r-date]").textContent=new Date(payment.paidAt||transaction.createdAt).toLocaleString("en-NG");
  document.querySelector("[data-r-method]").textContent=payment.method==="bank_transfer"?"Bank Transfer":"Flutterwave";
  document.querySelector("[data-r-amount]").textContent=money(contribution.amount);

  const status=document.querySelector("[data-r-status]");
  if(payment.status==="bank_transfer_pending"){
    status.textContent="TRANSFER PENDING VERIFICATION";
    status.className="status status-pending";
  }else if(["successful","success","completed"].includes(String(payment.status).toLowerCase())){
    status.textContent="PAID";
    status.className="status status-paid";
  }else{
    status.textContent=String(payment.status||"PENDING").toUpperCase();
    status.className="status status-pending";
  }

  document.querySelector("[data-sponsorship-form]").href=EQUIP50_CONFIG.sponsorshipFormUrl;
  document.querySelector("[data-partnership-form]").href=EQUIP50_CONFIG.partnershipFormUrl;

  document.querySelector("[data-print]").addEventListener("click",()=>window.print());

  document.querySelector("[data-download]").addEventListener("click",()=>{
    const receipt=document.querySelector("#receipt");
    const html=`<!doctype html><html><head><meta charset="utf-8"><title>Equip50 Receipt</title><style>body{font-family:Arial;padding:35px;color:#17212F}.receipt{max-width:700px;margin:auto;border:1px solid #ddd;border-radius:12px;padding:25px}img{width:120px}.row{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid #eee}.total{font-size:22px;font-weight:800;margin-top:18px}</style></head><body>${receipt.outerHTML}</body></html>`;
    const blob=new Blob([html],{type:"text/html"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=`Equip50-Receipt-${payment.tx_ref||transaction.txRef}.html`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
});
