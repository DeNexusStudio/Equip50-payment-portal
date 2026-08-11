
const KEYS = {
  user: "equip50_user",
  contribution: "equip50_contribution",
  transaction: "equip50_transaction",
  payment: "equip50_payment"
};

function saveUserData(data){sessionStorage.setItem(KEYS.user, JSON.stringify(data))}
function getUserData(){try{return JSON.parse(sessionStorage.getItem(KEYS.user))}catch{return null}}
function saveContributionData(data){sessionStorage.setItem(KEYS.contribution, JSON.stringify(data))}
function getContributionData(){try{return JSON.parse(sessionStorage.getItem(KEYS.contribution))}catch{return null}}
function saveTransactionData(data){sessionStorage.setItem(KEYS.transaction, JSON.stringify(data))}
function getTransactionData(){try{return JSON.parse(sessionStorage.getItem(KEYS.transaction))}catch{return null}}
function savePaymentResult(data){sessionStorage.setItem(KEYS.payment, JSON.stringify(data))}
function getPaymentResult(){try{return JSON.parse(sessionStorage.getItem(KEYS.payment))}catch{return null}}
function requireUserData(){
  const user=getUserData();
  if(!user){window.location.href="index.html";return null}
  return user;
}
