import React from 'react'
import Card from './Card'
import image1 from '../Assets/C.png'
import image2 from '../Assets/java.jpeg'
import image3 from '../Assets/phyton.jpg'

const cards = [
  {
    id: 1,
    title: 'Lenguaje C',
    image: image1,
    instructor: 'Dr. Joel Ayala',
    price: '$900 mxn',
    url: 'https://www.google.com'
  },
{
  id: 2,
  title: 'Java desde cero',
  image: image2,
  instructor: 'M. Angela Rios Luna',
  price: '$950 mxn',
  url: 'https://www.terra.com'
},
{
  id: 3,
  title: 'Python for datascience',
  image: image3,
  instructor: 'Dra. Luara Jalili',
  price: '$1000.00 mxn',
  url: 'https://www.uaemex.com'
}
]




export default function Cards() {
  console.log(cards)
  return (
    <div className='container d-flex justify-content-center align-items-center h-100'>
        <div className='row'>
          {
            cards.map(c => (
              <div className='col-md-4' key={cards.id}>
              <Card
              key={c.id}
              id={c.id}
              title={c.title}
              image={c.image}
              instructor={c.instructor}
              price={c.price}
              url={c.url}
              />
              </div>
            ))
          }
   
        </div>

    </div>
    
  )
}