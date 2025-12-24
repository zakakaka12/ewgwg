import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import TheClassic from './components/TheClassic/TheClassic'
import Feauters from './components/Feauters/Feauters'
import Various from './components/VariousAmazing/Various'
import FramerMotionExamples from '../../components/FramerMotion/FramerMotionExamples'

function HomePage() {

    return (
        <>
            <Header />
            <TheClassic/>
            <Feauters/>
            <Various/>
            <FramerMotionExamples/>
        </>
    )
}

export default HomePage
