import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { buyCake } from '../redux'
const HooksCakeContainer = () => {
    const  numOfCakes  = useSelector(state => state.cake.numOfCakes)
    const [numOfCakesToBuy, setNumOfCakesToBuy] = React.useState(1);
    const dispatch = useDispatch()
  return (
    <div>
        <h2>Num of Cakes - {numOfCakes} </h2>
        <input type="text" value={numOfCakesToBuy} onChange={e =>setNumOfCakesToBuy(e.target.value)} />
        <button onClick={()=>dispatch(buyCake(numOfCakesToBuy))}>Buy { numOfCakesToBuy} Cake</button>
    </div>
  )
}

export default HooksCakeContainer