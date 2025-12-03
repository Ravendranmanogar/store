import { Link } from "react-router-dom";

const AboutPage =()=>{
    return(
        <div style={{textAlign:'center',padding:'20px'}}>
            <h1>About Unstoppable Saas</h1>
            <p>We help Developers to build thier dreams</p>
            <Link to="/" style={{textDecoration:'underline',color:'blue'}}>Go to store
            </Link>

        </div>
    )
}