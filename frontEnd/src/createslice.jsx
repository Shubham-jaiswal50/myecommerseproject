import { createSlice } from "@reduxjs/toolkit";


const DisplaySlice = createSlice({
    
    name:"mycart",


    initialState:{
        task:[],
        cart:[],
        qty:1
        ,
    },

    reducers:{
        addtowislist:(state,actions)=>{

            state.cart = state.cart.filter(
                (item) => item.id !== actions.payload.id
            );
            let found = false;

          
            for(let i=0;i<state.task.length;i++){
                if(state.task[i].id==actions.payload.id){
                    state.task.splice(i,1)
                    found=true
                    break;
                }

            }
            if(found==false){
                state.task.push(actions.payload)
            }
            console.log(state.task)
            console.log(actions)
            console.log(actions.payload)

            },
            addtocart:(state,actions)=>{
                let isadded=false
                console.log(actions.payload)

                state.task = state.task.filter(
                    (item) => item.id !== actions.payload.id
                );
                for(let i=0;i<state.cart.length;i++){
                    if(state.cart[i].id==actions.payload.id){
                        

                        isadded=true
                        break
                    }
                }
                if(isadded==false){
                    state.cart.push(actions.payload)
                }


            },
            removefromcart:(state,actions)=>{
                console.log(actions.payload)
                for(let i=0;i<state.cart.length;i++){
                    if(state.cart[i].id==actions.payload.id){
                    state.cart.splice(i,1)
                    console.log(state.cart)
                }
            }

            

            },
            removefromwislist:(state,actions)=>{
                console.log(actions.payload)
                for(let i=0;i<state.task.length;i++){
                    if(state.task[i].id==actions.payload.id){
                    state.task.splice(i,1)
                    console.log(state.task)
                }
            }

            

            }, 
            increment:(state,actions)=>{
                console.log(actions.payload)
                for(let i=0;i<state.cart.length;i++){
                    if(state.cart[i].id==actions.payload.id){
                    state.cart[i].qty++
                   
                }
            }
                
                

            },
            decrement:(state,actions)=>{
                for(let i=0;i<state.cart.length;i++){
                    if(state.cart[i].id==actions.payload.id){
                    state.cart[i].qty--
                   
                }
            }
                
                

            }


          
        }
          
    }
)

export const {addtowislist,addtocart, removefromcart,removefromwislist,increment,decrement} = DisplaySlice.actions;
export default DisplaySlice.reducer;