import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { buyIceCream } from '../redux';
const IceCreamContainer = () => {
    const numOfIceCreams = useSelector(state => state.iceCream.numOfIceCreams);
    const dispatch = useDispatch();
  return (
    
    <div>
        <h1> Ice Creams  -  {numOfIceCreams}  </h1>
        <button onClick={()=>dispatch(buyIceCream())}> Buy Ice Cream</button>
    </div>
  )
}

export default IceCreamContainer