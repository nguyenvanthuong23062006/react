import { useState } from "react";
function Khung({title,title2,children,nhan}){
    const [so,setSo]=useState(0);
    
    return(
        <>
        <h1>{title}</h1>
        <h2>{title2}</h2>
        <h3>{children}</h3>
        <button onClick={nhan}>Nhan vao day</button>
        
        </>
    );
}
export default Khung;