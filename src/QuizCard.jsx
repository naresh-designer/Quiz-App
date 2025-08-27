import React, { useState } from 'react'
import { Data } from './Data'

const QuizCard = () => {
    const[card,setCard]=useState(Data)
    const[index,setIndex]=useState(0)
    const[score,setScore]=useState(0)

    const handleClick=()=>{
        if(index < card.length-1){
            setIndex(index+1)
        }else{
            document.querySelector('.score').innerHTML=`<h2>Your score is ${score} out of ${card.length}</h2>`
            document.querySelector('.card__content').innerHTML=''
            let nextBtn = document.querySelector('.next')
            nextBtn.innerHTML = 'Play Again'
            nextBtn.addEventListener('click',()=>{
                window.location.reload()
            })
        }
    }

    const cardCheckBox = document.querySelectorAll('.card__checkbox')

    cardCheckBox.forEach((curCheckBox)=>{
        curCheckBox.checked=false
    })

    const handleCheckBox = (e) =>{
        let chooseValue = e.target.value

        if(chooseValue === card[index].answer){
            setScore(index + 1)
        }
    }

  return (
    <>
    <div className="card">
        <div className="card__content">
        <h2>Q.{index+1} {card[index].question}</h2>
            <div className="car__opction">
                <div className="card__opction_content">
                    <input type="checkbox" className='card__checkbox' value={card[index].options[0]} onChange={handleCheckBox} /> {card[index].options[0]}
                </div>
                <div className="card__opction_content">
                    <input type="checkbox" className='card__checkbox' value={card[index].options[1]} onChange={handleCheckBox} /> {card[index].options[1]}
                </div>
                <div className="card__opction_content">
                    <input type="checkbox" className='card__checkbox' value={card[index].options[2]} onChange={handleCheckBox} /> {card[index].options[2]}
                </div>
                <div className="card__opction_content">
                    <input type="checkbox" className='card__checkbox' value={card[index].options[3]} onChange={handleCheckBox} /> {card[index].options[3]}
                </div>
            </div>
        </div>
        <div className="score"></div>
        <button className='next' onClick={()=>handleClick()} >Next</button>
    </div>
    </>
  )
}

export default QuizCard