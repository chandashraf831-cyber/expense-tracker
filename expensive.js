
const totalBalance = document.querySelector(".totalbalance");
const income = document.querySelector(".income-card");
const expensive = document.querySelector(".expensive");
const expensiveform = document.querySelector("#expenseForm");
const foodcotegory=document.querySelector("#category")
const inputtitle = document.querySelector("#title");
const inputAmount = document.querySelector("#amount");
const inputselectoptional = document.querySelector("#type");
const inputdate = document.querySelector("#date");
const transactionList = document.querySelector(".expensivelist");
const cleardlt=document.querySelector(".dlt")
let transactions = []
// Form Submit
expensiveform.addEventListener("submit", function(event) {
    event.preventDefault();
    const titledata = inputtitle.value;
    const userAmount = Number(inputAmount.value);
    const usetsection = inputselectoptional.value;
    const userdate = inputdate.value;
    const userfoodcotegory=foodcotegory.value
    const userobject = {
        id: crypto.randomUUID(),
        usertitle: titledata,
        useramount: userAmount,
        useesection: usetsection,
        userdate: userdate,
         usercotegory:userfoodcotegory
    };
    transactions.push(userobject);
    localStorage.setItem("myExpenses",JSON.stringify(transactions));
    calculateTotal();
    console.log(transactions);
    // Dynamic function call
    Expensivetracke();
    // Form clear 
    expensiveform.reset();

});
// Dynamic Transaction Rendering
function Expensivetracke() {
    transactionList.innerHTML="";
    transactions.forEach(function(value) {
        const newdiv = document.createElement("div");
        newdiv.classList.add("expensivetype");
        const title = document.createElement("p");
        title.classList.add("title");
        title.textContent = value.usertitle;
        const category = document.createElement("p");
        category.classList.add("category");
         category.textContent=value.usercotegory
        const type = document.createElement("p");
        type.classList.add("Type");
        type.textContent = value.useesection;
        const date = document.createElement("p");
        date.classList.add("Date");
        date.textContent = value.userdate;
        const amount = document.createElement("p");
        amount.classList.add("Amount");
        amount.textContent = `Γé╣${value.useramount}`;
        const deleteIcon = document.createElement("i");
        deleteIcon.classList.add("fa-solid", "fa-trash");
        deleteIcon.addEventListener("click",function(){
           deleteTransaction(value.id);
           calculateTotal();
        })
        // Add all elements inside parent div
        newdiv.append(
            title,
            category,
            type,
            date,
            amount,
            deleteIcon
        );
        // Add parent div inside transaction container
        transactionList.appendChild(newdiv);

    });
}
 cleardlt.addEventListener("click",function(){
            transactions=[];
                localStorage.setItem("myExpenses",JSON.stringify(transactions));
            Expensivetracke() ;
            calculateTotal();
        })
//yaha per 
function deleteTransaction(id)
{
 transactions=transactions.filter((uinquedlt)=>{
         return uinquedlt.id!==id
  })
  Expensivetracke();
                  localStorage.setItem("myExpenses",JSON.stringify(transactions));
}
//yaha per totalicome nikelge bhai
function calculateTotal()
{
     const incomeData = transactions.filter((value) => {
    return value.useesection === "income";
});
 console.log("yaha per income ",incomeData);
 const totalIcome=incomeData.reduce((acc,current)=>{
    return  acc+current.useramount
 },0)
 console.log("total icome:",totalIcome)
 //yaha per bhai expensive data 
 const expnsivedata=transactions.filter((value)=>{
    return value.useesection==="expense"
 })
 console.log("bhai yaha per expense",expnsivedata)
 const totalExpensive=expnsivedata.reduce((acc,current)=>{
    return acc+current.useramount
 },0)
  const totalkarcha=totalIcome-totalExpensive;
  console.log("totalbalance:",totalkarcha);
 console.log("total Expensive",totalExpensive)
 income.textContent = `Γé╣${totalIcome}`;
 expensive.textContent=`Γé╣${totalExpensive}`;
   totalBalance.textContent=`Γé╣${totalkarcha}`;
}
//yaha per bhai hm localstorage  sain data bhar nikalanege
const usersavedata=localStorage.getItem("myExpenses");
const userfinalsavedata=JSON.parse(usersavedata)||[];
function showsavedata(){
transactions=userfinalsavedata
Expensivetracke();
calculateTotal();
}
showsavedata();
 
