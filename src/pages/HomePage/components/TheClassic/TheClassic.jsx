import { Link } from 'react-router-dom'
import './TheClassic.css'

function TheClassic() {

    return (
        <>
            <section className='sectionClassic'>
                <div className='insClassic'>
                    <div className='clockGlorb'>
                        <img src="../public/image1.png" alt="" />
                        <img src="../public/image2.png" alt="" />
                        <img className='terib' src="../public/image3.png" alt="" />
                    </div>
                    <div className='classicDiv'>
                        <h3>The Classic Watch Of Reference.</h3>
                        <p>We have never left the limelight. In fact, based on random.</p>
                        <div>
                            <button>View All</button>
                            <img className='arrow' src="../public/icon.svg" alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default TheClassic
