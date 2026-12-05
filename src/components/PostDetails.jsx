import { useState } from "react"
import { useParams } from "react-router-dom"

export const PostDetails =()=>{
    const {postId} = useParams()
    const [post,setPost] = useState({})


    return (
        <div className="container">
            <img src=""/>
        </div>
    )
}