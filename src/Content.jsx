import React from 'react'
import {useState} from 'react'

const Content = () => {
    const [title,setTitle] = useState("");
    const [review,setReview] = useState("");
    const [submit,setSubmit] = useState(false);
    const [submittedtitle,setSubmittedtitle] = useState("");
    const [submittedreview,setSubmittedreview] = useState("");

    const handleChange=(e)=>{
        const{name,value} = e.target ;
        if(name === "title") setTitle(value);
        if(name === "review") setReview(value);
    } 

    const handleSubmit=()=>{
        if (title.trim() === "" || review.trim() === "") {
      alert("Please fill out both fields before submitting!");
      return;
    }
        setSubmittedtitle(title);
        setSubmittedreview(review);
        setSubmit(true)
    }

  return (
    <div>
      <h1>Movie Reviews </h1><br></br>
      <h3>Movie Title</h3>
      <input type="text" name="title" placeholder="Enter a Movie Title" onChange={handleChange}/>
      <h3>Movie Review</h3>
      <textarea type="text" name="review" placeholder="Enter your Review" rows="5"  onChange={handleChange} /><br></br>
      <button onClick={handleSubmit}>show review</button>
      
      {submit && <div>
        <h1>Movie Title : {submittedtitle}</h1>
        <p>Review : {submittedreview}</p>
      </div>}
    </div>
  )
}

export default Content
