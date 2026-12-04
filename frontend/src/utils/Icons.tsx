import { ShoppingCartPlus,UserRound,MapPin,Search,BadgeCheck,ArrowRight ,Flame ,Soup ,Utensils ,Sprout ,Heart ,Star,Plus ,IndianRupee ,ShieldCheck ,Leaf ,Motorbike ,Moped     } from 'lucide-react';

import { CombineData } from '../components/Main';

const Shop="../../public/icons/shop-xxl.png"

interface onlyIcon{
    Fillcolor?:string,
    TextFirst?:boolean,
    IconSize?:number
    color?:string,
}

function PureVegIcon(props:onlyIcon){
return(
<>
<div style={{width:`${props.IconSize?props.IconSize:5}px`,height:`${props.IconSize?props.IconSize:5}px`}} className={`iCon  border-2 rounded-md border-green-700 aspect-video flex items-center justify-center ${props.TextFirst?"order-2":"order1"}`}>
<div style={{width:`${props.IconSize?props.IconSize/2.5:5}px`,height:`${props.IconSize?props.IconSize/2.5:5}px`}}  className={`dot  bg-green-700 rounded-full`}>
</div>
</div>
</> 
)
}









export {ShoppingCartPlus,UserRound,MapPin,Search,BadgeCheck,ArrowRight ,Flame ,Soup ,Utensils ,Sprout ,Heart ,Star,Plus ,IndianRupee ,ShieldCheck ,Leaf ,Motorbike,Shop,PureVegIcon,Moped  }