import Hero from './Hero/Hero';
import Problem from './Problem/Problem';
import Solution from './Solution/Solution';
import Action from './Action/Action';
import HumanCost from './HumanCost/HumanCost';
import OurVision from './Ourvision/Ourvision';
import Impact from './Impact/Impact';

const Home = () => {
    return (
        <div>
            <Hero/>
            <Problem/>
            <HumanCost/>
            <Solution/>
            <OurVision/>
            <Impact/>
            <Action/>
        </div>
    );
};

export default Home;