/*
This import allows react to create React components and the 'useState' is a React Hook
that allows storing information that can change when the application is running.

*/
import React, { useState } from "react";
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
    { name: "About Me", angle: 0 },
    { name: "Projects", angle: 60 },
    { name: "Skills", angle: 120 },
    { name: "Experience", angle: 180 },
    { name: "Contact", angle: 240 },
    { name: "Home", angle: 300}
];


/** */
const LotusNavigation = () => {
    const [selected, setSelected] = useState(null);

    return(
        <div className = "lotus-wrapper">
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

                            <radialGradient id = "featureEye">
                                <stop offset = "0%" stopColor = "#00d5bd" />
                                <stop offset = "35%" stopColor = "#087e83" />
                                <stop offset = "65%" stopColor = "#173b55" />
                                <stop offset = "100%" stopColor = "#d8a94e" /> 
                            </radialGradient>

                            <filter id = "petalGlow">
                                <feGaussainBlur stdDeviation = "5" result = "blur" />
                                <feMerge>
                                    <feMergeNode in = "blur" />
                                    <feMergeNode in = "SourceGraphic" />
                                </feMerge>
                            </filter>
                    </defs>

                    {/*This is the outer lotus petals*/}
                    {petals.mao((petal) => (
                        <g
                            key = {petal.name}
                            transform = {`rotate (${petal.angle} 200 200)`}
                        >
                            <g
                                className = "lotus-petal"
                                role = "button"
                                tabIndex = "0"
                                aria-label = {petal.name}
                                onClick = {() => setSelected(petal.name)}
                                onKeyDown = {(event) => {
                                    if (
                                        event.key === "Enter" ||
                                        event.key === " "
                                    ) {
                                        event.preventDefault();
                                        setSelected(petal.name);
                                    }
                                }}
                                >
                                    <path
                                        className = "petal-shape"
                                        d = "
                                            M 200 215
                                            C 125 180, 125 85, 200 25
                                            C 275 85, 275 180, 200 215
                                            Z
                                            "
                                    />

                                    {/*Peacock-Inspired Feather decoration*/}
                                    <path
                                        className = "feather-stem"
                                        d = "M 200 185 Q 190 145 200 105"
                                    />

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
                    {[30, 150, 270].map((angle) => (
                        <g
                            key = {angle}
                            transform = {`rotate(${angle} 200 200)`}
                            className = "inner-petal"
                        >
                            <path
                                d = "
                                    M 200 220
                                    C 145 190, 155 125, 200 85
                                    C 245 125, 255 190, 200 220
                                    Z
                                    "
                                />
                        </g>
                    ))}

                    {/*Lotus centre*/}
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

                    <circle
                        cx = "200"
                        cy = "200"
                        r = "9"
                        fill = "#e8c77e"
                    />
                </svg>

                {selected && (
                    <div className = "lotu-selection">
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

export default LotusNavigation;
