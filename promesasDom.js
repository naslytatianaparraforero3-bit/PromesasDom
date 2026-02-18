const users = [

{ id: 1, name: "Juan Pérez", email: "juan.perez@example.com" },

{ id: 2, name: "María Gómez", email: "maria.gomez@example.com" },

{ id: 3, name: "Carlos Rodríguez", email: "carlos.rodriguez@example.com" },

{ id: 4, name: "Laura Martínez", email: "laura.martinez@example.com" },

{ id: 5, name: "Andrés López", email: "andres.lopez@example.com" },

];



function buscarUsuario(id){

return new Promise((resolve,reject)=>{


setTimeout(()=>{


const user = users.find(u=>u.id==id);


if(user){

resolve(user);

}

else{

reject("Usuario no encontrado X");

}


},2000);


});


}



const boton=document.getElementById("btnBuscar");

const resultado=document.getElementById("resultado");



boton.addEventListener("click",()=>{


const id=document.getElementById("idInput").value;


/* LOADING */

resultado.classList.remove("error");

resultado.classList.add("mostrar","loading");

resultado.innerHTML="Buscando usuario... ";



buscarUsuario(id)


.then(user=>{


resultado.classList.remove("loading");


resultado.innerHTML=

`

<h3>Usuario encontrado </h3>

Nombre: ${user.name}<br>

Email: ${user.email}

`;


})


.catch(error=>{


resultado.classList.remove("loading");

resultado.classList.add("error");


resultado.innerHTML=error;


})


.finally(()=>{


console.log("Proceso terminado");


});


});
