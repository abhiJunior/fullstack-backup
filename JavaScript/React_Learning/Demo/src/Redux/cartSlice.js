import {createSlice} from "@reduxjs/toolkit"

const calculateTotal = (cartItems,appliedCoupon)=>{
    let subtotal = Object.values(cartItems).reduce((acc,item)=>{
        return acc += item.product.price*item.count
    },0)

    if (appliedCoupon){
        const {discountamount} = appliedCoupon
        subtotal -= discountamount
    }
    return subtotal < 0 ? 0 :subtotal;
}
const cartSlice = createSlice({
    name : "cart",
    initialState :{
        cartItems : {},
        coupons : [
            {code:"SAVE10",discountamount:10},
            {code:"SAVE100", discountamount:100}
        ],
        appliedCoupon : null,
        total : 0
    },
    reducers : {
        addcartItems : (state,action)=>{
            const product = action.payload
            const id = product.id 
            if (state.cartItems[id]){
                state.cartItems[id].count += 1
            }else{
                state.cartItems[id] = {count : 1,product}
            }
            state.total = calculateTotal(state.cartItems,state.appliedCoupon)
        },
        removecartItems : (state,action)=>{
            const id = action.payload 
            if (state.cartItems[id]){
                state.cartItems[id].count -= 1
            }
            if (state.cartItems[id] <= 0){
                delete state.cartItems[id]
            }

            state.total = calculateTotal(state.cartItems,state.appliedCoupon)

        },
        addCoupon : (state,action)=>{
            const code = action.payload.trim().toUpperCase();
            const coupon = state.coupons.find((coupon)=>coupon.code === code);
            state.appliedCoupon = coupon || null ;
            state.total = calculateTotal(state.cartItems,state.appliedCoupon)
        },
        clearcartItems :(state)=>{
            state.cartItems = {};
            state.appliedCoupon = null ;
            state.total = 0;
        },
        removeCoupon : (state)=>{
            state.appliedCoupon = null
            state.total = calculateTotal(state.cartItems,null)
        }
    }

})

export const {addCoupon,addcartItems,removeCoupon,removecartItems,clearcartItems} = cartSlice.actions;
export default cartSlice.reducer;