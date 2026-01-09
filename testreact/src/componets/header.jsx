import React from "react";
import Content from "./content";
import image1 from "../assets/2K7A5810.JPG"
import image2 from "../assets/2K7A5810.JPG"
import image3 from "../assets/2K7A5810.JPG"

function Header({items}){
const title ="welcome to header "
const image=[image1,image2,image3]
    // logics
    return(
        <>
        <Content Title={title} images={image} />
        <div>
            {items.map((item,idex)=>(
<li key={idex}>{item}</li>
            )

            )}
        </div>
        </>
    )

}
export default  Header;