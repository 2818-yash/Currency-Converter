// function change()
// {
//     const element=document.getElementById("head1");
//     element.innerText="Hello World Button";
//     element.style.backgroundColor="red";
//     element.style.color="blue"
//     element.style.width="50%"
//     element.style.fontWeight="bold"
// }

// function change(){

//     const element=document.getElementById("head1");
//     element.setAttribute("src","https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg");
//     element.style.borderRadius="50px"
//     element.style.border="2px solid black";
//     element.style.display=flex;

// }

// function change(){
//      const elements=document.getElementsByTagName("p")
//  elements[0].style.color="blue";
//  elements[1].style.color="green";
//  elements[2].style.color="pink";

// for(const element of elements){
//     element.style.backgroundColor="black"
// }

// }

// function change(){
//     const element=document.getElementsByClassName("head");

//     for(elements of element){
//         elements.style.color="white"
//         elements.style.backgroundColor="black"
//     }
// }

// function change(){
//     const element=document.querySelector(".text");
//   element.style.backgroundColor="red"
// }

// function change(){
//     const element=document.querySelectorAll(".container .text");

//     element.forEach(elements => {
//          elements.style.backgroundColor="red";

//     });

// }

// function change() {
//   element = document.getElementsByName("user");

//   for (const elements of element) {
//     console.log(elements.value);
//   }

//   GenderChoice = document.getElementsByName("user1");
//   GenderChoice.forEach((element) => {
//     if (element.checked) {
//       console.log("GenderChoice", element.value);
//     }
//   });
// }

// function change(){

//     GenderChoice=document.getElementsByName("user1");
//     GenderChoice.forEach(element => {
//         if(element.checked){
//             console.log("GenderChoice",element.value)
//         }

//     });
// }


// function red(){
//     const element=document.getElementById("mydiv")
//     element.style.backgroundColor="red";
// }

// function yellow(){
//     const element=document.getElementById("mydiv")
//     element.style.backgroundColor="yellow";
// }



// document.getElementById("btn").addEventListener("click",function(){

//     document.getElementById("para").style.backgroundColor="red";
// })

// const btn=document.getElementById("btn");
//   btn.addEventListener("click",()=>{
//     document.getElementById("para").style.backgroundColor="red";

//   });

//   btn.addEventListener("mouseenter",()=>{
//     document.getElementById("para").style.backgroundColor="black";

//   });

//    btn.addEventListener("mouseleave",()=>{
//     document.getElementById("para").style.backgroundColor="yellow";

//   });

// const form=document.getElementById("loginForm");
// const msg=document.getElementById("msg");

// form.addEventListener("submit",function(event){
//     event.preventDefault();

//     const username=document.getElementById("uname").value;
//     const password=document.getElementById("pass").value;


//     msg.textContent=`Logged with username ${username} and password ${password}`

// });

// const element=document.getElementById("fruitSelect");
// const msg=document.getElementById("msg");


// element.addEventListener("change",function(){

//     const selectFruit=element.value;

//     if(selectFruit){
//         msg.textContent=`You Selected ${selectFruit}`;
//     }
//     else{

//     }
// });

// const username=document.getElementById("uname");

// username.addEventListener("focus",function(){
//      this.style.outline="2px solid red";
//     this.style.border="2px solid red";

// });




// username.addEventListener("blur",function(){
//      this.style.outline="2px solid black";
//     this.style.border="2px solid black";

// });








