import React from 'react';
import "./Home.css";
import PondWater from "./PondWater";
import LotusNavigation from "./LotusNavigation";

const Home = () => {
    return (
        <main className="home-container" id="home">

            {/*The code for the Main Lotus Pond*/}
            <div className="pond-background">
                <PondWater />
                
                {/*The Introduction portion*/}
                <section className="home-intro">
                    <p className="welcome-text">Namaste & Welcome!</p>

                    <h1>I'm Purnima.</h1>
                    <h2>Creativity meets technology.</h2>

                    <p className="intro-description">I'm a Computer Science student from Victoria, BC. I'm 
                        passionate about software development and love creating projects that solve 
                        real-world problems. In my free time, I enjoy hiking, cooking, and exploring 
                        new technologies. This website is a place where I share my projects, 
                        experiences, and thoughts on technology. Welcome to my little corner of the 
                        world, where I share my projects, experiences, and journey in technology.</p>

                    <a href="#/projects" className="explore-button">Explore My Work</a>

                </section>

                {/*Interactive Lotus Implementation Program*/}
                <LotusNavigation />

                {/*Code for the Decorative Footer*/}
                <div className="pond-footer">
                    <span>Designed with creativity</span>
                    <span>✦</span>
                    <span>Inspired by nature</span>
                </div>
            </div>
        </main>
    );
};

export default Home;