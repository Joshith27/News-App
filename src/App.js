import { useEffect,useState } from 'react';
import './App.css';
import News from './News';

function App() {

let[articles,setArticles] = useState([]);
let[category,setCategory] = useState("india");
let[date,setDate] = useState("2025-10-05");


useEffect(()=>{

fetch(`https://newsapi.org/v2/everything?q=${category}&from=${date}&apiKey=289ea20c51cf4e7991c688a08847c88f`)
.then((response=>response.json()))
.then((news)=>{
  setArticles(news.articles);
  console.log(news.articles);
})
.catch((err)=>{
  console.log(err);
})

},[category,date])

  return (
    <div className="App">
     
    <header className='header'>

    <h1>Punguls News</h1>

    <input type='text' onChange={(event)=>{
      if(event.target.value!=="")
      {
        setCategory(event.target.value);
      }
      else{
        setCategory("india");
      }
    }} placeholder='search News'></input>

    <input type="date" onChange={(event)=>{
      if(event.target.value!=="")
      {
        setDate(event.target.value);
      }
      else{
        setDate("2025-10-05");
      }
    }} placeholder='Date'></input>

    </header>


    <section className='news-articles'>

      {

        articles.length!==0?

        articles.map((article)=>{
          return(
            <News article={article}/>
          )
        })
        :
        <h3>No news found for searched text</h3>
      }
    

         </section>

    </div>
  );
}

export default App;
