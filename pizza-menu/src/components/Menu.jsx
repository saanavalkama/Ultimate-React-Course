import {pizzaData} from '../data'
import Pizza from './Pizza'

const Menu = () => {  

  return(
    <main className='menu'>
      <h2>Our menu</h2>
      {pizzaData.length > 0 ? (
        <>
          <p>Authentic Italian cusisne. 6 creative dishes to choose from. All from our stove oven, all organic, all delicious</p>
          <ul className='pizzas'>
            {pizzaData.map(data => <Pizza data={data} key={data.name}/>)}
          </ul>     
        </>
      ): <p>We are still working on menu. Please come check the web page later</p>
      }   
    </main>
  )
}

export default Menu