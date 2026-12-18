/*
This import allows react to create React components and the 'useState' is a React Hook
that allows storing information that can change when the application is running.

*/
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
//This imports the CSS file responsible the styling for the lotus
import "./LotusNavigation.css";

/*
This creates an array called petals that stores elements, where each petal represents a
petal. Where each petal is given 2 properties:
 - Name: This is the section associated with the petal
 - Angle: This is the rotation angle used to position the petal, here the angles are used
          used to evenly distributed around the centre of the lotus. The difference
          between each angle is 60 degrees.
*/
const petals = [
    { name: "About Me", angle: 0, path: "/about" },
    { name: "Projects", angle: 60, path: "/projects" },
    { name: "Skills", angle: 120, path: "/" },
    { name: "Experience", angle: 180, path: "/" },
    { name: "Contact", angle: 240, path: "/contact" },
    { name: "Home", angle: 300, path: "/" }
];


/*
This creates a React functional component LotusNavigation. The next line in this 
component is the state management. It is the state management that gives 2 things:
- selected: This stores the currently selected petal
- setSelected: This updates the selected petal
initially useState(null); is used to show that no petal has been selected yet.
*/
const LotusNavigation = () => {
    
    //* This is the line state management
    const [selected, setSelected] = useState(null);
    const navigate = useNavigate();

    return(
        <div className = "lotus-wrapper">

            {/*
            This is where the lotus actually gets drawn. SVG stands for scalable vector
            graphics, which are made from shapes, paths, lines and other mathematical
            descriptions. These are useful for many reasons:
            - The lotus can be scaled without losing image quality
            - The petals can be colored individually
            - The individual shapes can be animated
            - Each individual petal is clickable
            This has 4 properties:
            - className = This connected the SVG to the CSS
            - viewBox = This defines the coordinate system of the drawing
            - role = This helps assistive techology understand the element
            - aria-label = This gives the SVG an accessible description

            In this section the 'onClick{() => setSelected(petal.name)}' is the most
            important part because when a petal is clicked the setSelected() is updated
            to the selected state. 
            */}
            <svg
                className = "lotus-svg"
                viewBox = "0 0 400 400"
                role = "group"
                aria-label = "Interactive lotus navigation"
                >
                    <defs>
                        <linearGradient
                            id = "petalGradient"
                            x1 = "0%"
                            y1 = "0%"
                            x2 = "100%"
                            y2 = "100%">
                                <stop offset = "0%" stopColor = "#ffe0e5" />
                                <stop offset = "50%" stopColor = "#e98ca9" />
                                <stop offset = "100%" stopColor = "#a83f70" />
                            </linearGradient>

                            <radialGradient id = "featherEye">
                                <stop offset = "0%" stopColor = "#00d5bd" />
                                <stop offset = "35%" stopColor = "#087e83" />
                                <stop offset = "65%" stopColor = "#173b55" />
                                <stop offset = "100%" stopColor = "#d8a94e" /> 
                            </radialGradient>

                            <filter id = "petalGlow" x = "-30%" y = "-30%" width = "160%" height = "160%">
                                <feGaussianBlur stdDeviation = "5" result = "blur" />
                                <feMerge>
                                    <feMergeNode in = "blur" />
                                    <feMergeNode in = "SourceGraphic" />
                                </feMerge>
                            </filter>
                    </defs>

                    {/*This is the outer lotus petals*/}
                    {petals.map((petal) => (
                        <g
                            key = {petal.name}
                            transform = {`rotate(${petal.angle} 200 200)`}
                        >
                            <g
                                className = "lotus-petal"
                                role = "button"
                                tabIndex = "0"
                                aria-label = {petal.name}
                                onClick = {() => {
                                    setSelected(petal.name);
                                    navigate(petal.path);
                                }}

                                /*
                                This allows someone to select a petal using the keyboard.
                                The user can press either 'Enter' or 'Space' when the 
                                petal is focused.
                                */
                                onKeyDown = {(event) => {
                                    if (
                                        event.key === "Enter" ||
                                        event.key === " "
                                    ) {
                                        event.preventDefault();
                                        setSelected(petal.name);
                                        navigate(petal.path);
                                    }
                                }}
                                >
                                    {/*
                                    This is the actual shape of the petal. The SVG  paths
                                    uses the commands to draw shapes. Here the commands
                                    that are used are as follows:
                                    - H = This moves to a coordinate
                                    - C = This draws a cubic Bezier curve
                                    - Z = This closes the shape
                                    The coordinates determines where the petal begins, how
                                    its curve bend, and where it ends. The 2 C commands 
                                    create the curved sides of the petal, which gives the
                                    shape its pointed  lotus-petal appearance.
                                    */}
                                    <path
                                        className = "petal-shape"
                                        d = "M 200 215 C 125 180, 125 85, 200 25 C 275 85, 275 180, 200 215 Z"
                                    />

                                    {/*Peacock-Inspired Feather decoration*/}

                                    {/*This creates the curved stem of the feather. Here Q is 
                                    used instead of C because Q creates a quadratic Bezier
                                    curve.
                                    */}
                                    <path
                                        className = "feather-stem"
                                        d = "M 200 185 Q 190 145 200 105"
                                    />

                                    {/*
                                    This creates an oval shape, where there are 4
                                    properties that are used in this:
                                    - cx = horizontal centre
                                    - cy = vertical centre
                                    - rx = horizontal radius
                                    - ry = vertical radius
                                    Then smaller ellipses are layered on top of each other 
                                    to create the peacock-feather eye.
                                    */}
                                    <ellipse
                                        cx = "200"
                                        cy = "125"
                                        rx = "16"
                                        ry = "29"
                                        fill = "#d7a34d"
                                    />

                                    <ellipse
                                        cx = "200"
                                        cy = "125"
                                        rx = "11"
                                        ry = "23"
                                        fill = "#087e83"
                                    />

                                    <ellipse
                                        cx = "200"
                                        cy = "125"
                                        rx = "6"
                                        ry = "15"
                                        fill = "url(#featherEye)"
                                    />

                                    <circle
                                        cx = "200"
                                        cy = "125"
                                        r = "3"
                                        fill = "#e8d9a1"
                                    />
                                </g>
                        </g>
                    ))}

                    {/*Inner Petals*/}

                    {/*
                    This creates 3 additional petals, which is why these are not part
                    of the original petals array. Instead, this part uses a smaller
                    array that has 3 rotation angles. The inner 3 petals add depth and 
                    make the flower look layered. 
                    */}
                    {[30, 150, 270].map((angle) => (
                        <g
                            key = {angle}
                            transform = {`rotate(${angle} 200 200)`}
                            className = "inner-petal"
                        >
                            <path
                                d = "M 200 220 C 145 190, 155 125, 200 85 C 245 125, 255 190, 200 220 Z"
                                />
                        </g>
                    ))}

                    {/*Lotus centre*/}

                    {/*
                    This creates the outer circle at the centre of the lotus.
                    */}
                    <circle
                        cx = "200"
                        cy = "200"
                        r = "34"
                        className = "lotus-centre"
                    />

                    <circle
                        cx = "200"
                        cy = "200"
                        r = "22"
                        className = "lotus-centre-inner"
                    />
                    
                    {/*
                    This creates a smaller circle inside the outer circle of the centre
                    of the lotus. This adds the gold centre. This along with the other
                    three circles creates the centre of the flower.
                    */}
                    <circle
                        cx = "200"
                        cy = "200"
                        r = "9"
                        fill = "#e8c77e"
                    />
                </svg>

                {/*This uses conditional rendering. This means that if 'selected' contains
                a value, it displays the selection panel. If 'selected' is 'null' then
                nothing is displayed.
                */}
                {selected && (
                    <div className = "lotus-selection">
                        <span>{selected}</span>
                        <button
                            onClick = {() => setSelected(null)}
                            aria-label = "Clear selection"
                        >
                            x
                        </button>
                    </div>
                )}
        </div>
    );
};

//This exports the component so that it can be imported and used inside Home.js
export default LotusNavigation;