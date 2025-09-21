import logoimg from './assets/Logo.png'
import HeroLeft from './components/HeroLeft'
import HeaderRight from './components/HeaderRight'
import NavLinks from './components/NavLinks'
import HeroRight from './components/HeroRight'
import SpecialLeft from './components/SpecialLeft'
import SpecialRight from './components/SpecialRight'
import SectionHeading from './components/SectionHeading'
import ComboItem from './components/ComboItem'
import Resturant from './components/Resturant'
import Login from './components/Login'
import Footer from './components/Footer'
import peppypanner from './assets/combo/peppy-panner-combo.png'
import kulhadcombo from './assets/combo/kulhad-combo.png'
import extravaganza from './assets/combo/Extravaganza-combo.png'
import chhesecorn from './assets/combo/chhesecorn-combo.png'
import { useState } from 'react'
const App = () => {
  const combos = [
    {
      badge: "Bestseller",
      comboname: "Kulhad Pizza",
      combodes: "A unique pizza with an Indian twist, baked in a clay pot for a smoky flavor.",
      comboprice: 189,
      comboimg: kulhadcombo
    },
    {
      badge: "Bestseller",
      comboname: "Peppy Panner Pizza",
      combodes: "Twice the taste, twice the fun! Savor our Peppy Paneer Pizza",
      comboprice: 149,
      comboimg: peppypanner
    },
    {
      badge: "Bestseller",
      comboname: "Extravaganza Pizza",
      combodes: "A vibrant mix of fresh veggies. Loaded with olives, mushrooms, peppers, and onions for a truly extravagant delight.",
      comboprice: 149,
      comboimg: extravaganza
    },
    {
      badge: "Bestseller",
      comboname: "Chhese Corn Pizza",
      combodes: "A sweet and savory treat! Loaded with a double layer of cheese and juicy corn for a rich, creamy taste.",
      comboprice: 120,
      comboimg: chhesecorn
    }
  ]
  const [theme, settheme] = useState(false)
  const changetheme = () => {
    settheme(!theme)
  }
  const [add, setadd] = useState(0)
  const addfun = () => {
    if (add >= 0 && add <= 9) {
      setadd(add+1)
    }
    else {
      setadd(add)
    }
  }
  return (
    <>
      <div style={{ backgroundColor: theme ? "#f5e6d3" : "black", color: theme ? "black" :"#f5e6d3"}}>
        <header className='flex'>
          <div className="logos">
            <img src={logoimg} className="logo" alt="" />
          </div>
          <NavLinks />
          <HeaderRight changetheme={changetheme} />
        </header>
        {/* Hero Section */}
        <section className='Hero'>
          <HeroLeft />
          <HeroRight />
        </section>
        {/* Special Offer */}
        <section className='Special-offer'>
          <SpecialLeft />
          <SpecialRight />
        </section>
        {/* Combo-section */}
        <section className='Combo-section'>
          <SectionHeading />
          <div className='Combo-column'>
            {
              combos.map(combo => {
                return (
                  <ComboItem combo={combo} add={add} addfun={addfun} />
                )
              })
            }
          </div>
        </section>
        {/* Menu Section */}
        <section className='Menu-section'>
          <SectionHeading />
          <div className='Combo-column'>
            {/* <ComboItem />
          <ComboItem />
          <ComboItem /> */}
          </div>
        </section>
        {/* Resturants Section */}
        <section className='Resturants-section'>
          <SectionHeading />
          <div className='Resturants-column'>
            <Resturant />
            <Resturant />
            <Resturant />
          </div>
        </section>
        {/* lofin section */}
        <section className='Login-section'>
          <div className='Login-container'>
            <Login />
          </div>
        </section>
        <footer className='Footer-section'>
          <Footer />
        </footer>
      </div>
    </>
  )
}
export default App