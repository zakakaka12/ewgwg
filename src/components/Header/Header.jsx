import { Link } from 'react-router-dom'
import './Header.css'

function Header() {

    return (
        <>
            <div className='overlayHeader'>
                <header className='insint'>
                    <div className='sooHeads'>
                        <div className='tooHead'>
                            <h3>Times</h3>
                            <nav className='navigation'>
                                <ul>
                                    <li>WATCHES</li>
                                    <li>ABOUT US</li>
                                    <li>STORE</li>
                                </ul>
                            </nav>
                        </div>
                        <div className='Longsl'>
                            <div className='Kartin'>
                                <img src="../public/Ico.svg" alt="" />
                            </div>
                            <div className='firstSelect'>
                                <select name="" id="">
                                    <option value="">RU</option>
                                    <option value="">EN</option>
                                </select>
                                <a href="">LOG IN</a>
                            </div>
                        </div>
                    </div>
                </header>
                <div className='vloksq'>
                    <div className='Orogon'>
                        <div className='LoLos'>
                            <h1>Discover <br />
                                Luxurious Watch <br />
                                Which You Will Love.</h1>
                            <p>What looked like a small patch of purple grass, above five feet square,<br />
                                was moving across the sand in their direction. Almost do am or limits <br />
                                hearts. Resolve parties but why she shewing. She sang know now <br />
                                how nay cold real case. </p>
                        </div>
                        <div className='buton'>
                            <button className='readss'>READ MORE</button>
                            <img className='arrow' src="../public/icon.svg" alt="" />
                        </div>
                    </div>
                    <div className='izobhki'>
                        <div className='ozion'>
                            <img src="../public/image.png" alt="" srcset="" />
                            <div className='asosuil'>
                                <h1> $215</h1>
                                <img src="../public/Navigaton.svg" alt="" srcset="" />
                            </div>
                            <a href="">
                                <div className='linKs'>
                                    <h2>Calibre 9001-Classic Watch</h2>
                                    <img src="../public/Icon2.svg" alt="" />
                                </div>
                            </a>
                        </div>

                    </div>
                </div>
            </div>
            <main>
            </main>
        </>
    )
}

export default Header
