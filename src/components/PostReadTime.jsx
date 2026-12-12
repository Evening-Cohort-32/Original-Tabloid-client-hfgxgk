export const PostReadTime =(post)=>{
    
    const calReadTime =()=>{
        const wordCount = (`${post.content}`).trim().split(/\s+/).filter(Boolean).length
        
        return (Math.max(1, Math.round(wordCount / 230))) 
    }

    return (
        `Read Time: ${calReadTime()} min`
    )
}