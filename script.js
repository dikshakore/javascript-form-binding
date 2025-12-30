var user1 = document.querySelector('#user1')
var pwd1 = document.querySelector('#pwd1')

function onFormSubmit(){
  
    console.log(user1.value ,pwd1.value)
}

var LoginForm1 = document.querySelector('#Loginform1')

Loginform1.addEventListener('submit',(event)=>{
    event.preventDefault() 
    console.log(Loginform1.user.value)
    console.log(Loginform1.pass.value)
})

var Loginform2 = document.querySelector('#Loginform2')

Loginform2.addEventListener('submit',(e)=>{
    e.preventDefault()
    const Formdata = new FormData(Loginform2)
    console.log(Formdata)
    console.log(Formdata.get('username'))
    console.log(Formdata.get('password'))
})
