import { server } from "./server";


let serv=new server();

serv.app.listen(3000,()=>{
    console.log('server has started at 3000');
})


//#region promise async awaut try catch

// function is_MathXbook_Availbale()
// {
//     return true;
// }
// function is_MathYbook_Availbale()
// {
//     return false;
// }

// function result(){
//     return new Promise((resolve,reject)=>{
//         if(is_MathXbook_Availbale())
//             return resolve('Math X book Available');
//         else if(is_MathYbook_Availbale())
//             return resolve('Math Y book Available');
//         else
//             return reject('No book avialble');
//     });
// }
// // result().then((res)=>{
// //     console.log(res);
// // }).catch((err)=>{
// //     console.log(err);
// // })

// async function final() {
//     try{
//         const resp=await result();
//         return resp;
//     }
//     catch(ex){
//         return Promise.reject(ex);
//     }
// }
// final().then(data=>{
//     console.log('final data',data);
// }).catch(err=>{
//     console.log('error!',err);
// })
//#endregion

//#region spread operator
// const obj1={id:1,name:'sudipta'};
// const obj2={...obj1,email:"sudipta@gmail.com"};
// console.log(obj2);
//#endregion

