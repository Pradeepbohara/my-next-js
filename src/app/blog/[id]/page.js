
import Link from "next/link";
const SingleArticlePage =  async({params}) =>{
    const {id} = await params;
    
    return (
        <div>
        <div>    
         Single article Page : {id} </div>
        </div>
    )
}
export default SingleArticlePage