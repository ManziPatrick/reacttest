import React from "react";


function Content({Title,images}){

    // logics
    return(
        <>
        <div>
           <h1>{Title}</h1>
        </div>
        <div style={{display:"flex", margin:"20px", gap:"20px"}}>
{images.map((image,index)=>(
 <img  key={index} src={image}  style={{width:"100px",height:100}} />
))

}
        </div>
      
        </>
    )

}
export default  Content;