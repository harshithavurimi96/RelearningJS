// async -makes a function return a promise
//      await - makes an async function wait for a promise 


// the below functions return a promise bbased on the condition given in the function
// function walkdog(){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{

//             const dogWalked = true;

//             if(dogWalked){
//                 resolve("you walk the dog");
//             }
//             else{
//                 reject("you didn't walk the dog");
//             }
//         }, 1500);

//     });
// }

function cleanKitchen(){
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            const kitchenCleaned = true;

            if(kitchenCleaned){
                resolve("the kitchen is cleaned");
            }
            else{
                reject("the kitchen is not cleaned");
            }
        }, 1500);
    });

}

function takeOutTrash(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {

            const trashTakeOut = true;

            if(trashTakeOut){
                resolve("yor trash is cleaned");
            }
            else{
                reject("your trash is not cleaned");
            }


        }, 1500);
    });

}

function walkDog(){
    return newPromise((resolve,reject) => {
        const dogWalked = true;

        if(dogWalked){
            resolve("you walk the dog");
        }
        else{
            reject("you didn't walk the dog");
        }

    });
}


async function doChores(){

try{
        
    const walkDogResult = await walkDog();
    console.log(walkDogResult);

    const cleankitchenResult = await cleanKitchen();
    console.log(cleankitchenResult);

    const takeOutTrashResult = await takeOutTrash();
    console.log(takeOutTrashResult);

    console.log("all chores are done");

}

    catch(error){
        console.error(error);
    }

}