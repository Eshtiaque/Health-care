import Hero from './Hero/Hero';
import Problem from './Problem/Problem';
import Solution from './Solution/Solution';
import Action from './Action/Action';
import HumanCost from './HumanCost/HumanCost';
import Impact from './Impact/Impact';
import Ourvision from './Ourvision/Ourvision';

const Home = () => {
    return (
        <div>
            <Hero/>
            <Problem/>
            <HumanCost/>
            <Solution/>
            <Ourvision/>
            <Impact/>
            <Action/>
        </div>
    );
};

export default Home;