import { useState } from 'react';


export function Expandle_card(props){
    const [click,Doclick] =useState();

    return  <section onClick={()=>{
        Doclick(clicks=> !clicks)
    }}>

    {click?
    <img src="favicon.svg"> </img>:
    props
    }  

    </section>


}