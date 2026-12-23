/*This file uses the React to draw an animated blue water on a canvas using WebGl. with a ripple effect that
follows the mouse(subject to change in future implementations/changes). Javascript is used to set everything
up, and a small program on the graphics card(the fragment shader) picks the color of every pixel, every frame.*/

/*This line imports react with 2 hooks:
    - useEffect = This runs the code after it is rendered
    - useRef = This holds a refer that presists between renders*/
import React, { useEffect, useRef } from "react";

//This loads the component's styles by importing the Cascading Styles File, PondWater.css
import "./PondWater.css";

/*Lines 14-31 create a constance PondWater that gets the canvas, turns on WebGL, and creates the variables 
that change over time. rippleTime stats at 100 so tgere are no ripples shown on load.*/
const PondWater = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        //Here WebGL calculates the color of every pixel on the water surface
        const context = canvas.getContext("webgl", {alpha: true, antialias: true});

        if(!gl){
            console.error("WebGL is not supported by this browser.");
            return;
        }

        let animationFrame;
        let StartTime = performance.now();

        let mouse = [0.5 , 0.5];
        let rippleTime = 100;

        const vertexShaderSource = `attirbute vec2 position;
        
        void main() {
            gl_Position = vec4(position, 0.0, 1.0);
            }`;

        const fragementShaderSource = `
            precision mediump float;
            
            uniform vec2 resolution;
            uniform float time;
            uniform vec2 mouse;
            uniform float rippleTime;
            
            void main() {
            vec2 uv = gl_FragCoord.xy / resolution.xy;
            
            vec2 p = uv;
            p.x *= resolution.x / resolution.y;

            float t = time;
            float wave1 = sin(p.x * 5.0 + p.y * 3.0 + t * 0.7);
            float wave2 = sin(p.y * 7.0 - p.x * 2.5 - t * 0.5);

            float wave3 = sin((p.x + p.y) * 8.0 + t * 0.35);

            float distortion = wave1 * 0.035 + wave2 0.025 + wave3 * 0.015;

            vec2 distortedUV = uv;

            distortedUV.x += distortion;
            distortedUV.y += distortion * 0.7;

            float lightPattern = sin(distotedUV.x * 32.0 + sin(distortedUV.y * 18.0 + t * 0.6) * 3.0 +
                t * 0.8);

            float lightPattern2 = sin(distortedUV.y * 27.0 + sin(distortedUV.x * 15.0 - t *0.5) * 2.5);

            float caustics = lightPattern * lightPattern2;

            float highlights = smoothstep(0.55, 0.95, caustics);

            vec3 deepBlue = vec3(0.005, 0.055, 0.20);
            vec3 sapphire = vec3(0.015, 0.22, 0.48);
            vec3 brightBlue = vec3(0.12, 0.48, 0.75);

            float colorVariation = 0.5 + 0.5 * sin(distortion * 35.0 + t);

            vec3 waterColour = mix(deepBlue, sapphire, colorVariation);

            waterColour = mix(waterColour, brightBlue, highlights * 0.35);

            vec2 ripplePosition = uv - mouse;
            ripplePosition.x *= resolution.x / resolution.y;

            float distanceFromMouse = length(ripplePosition);

            float rippleWave = sin(distanceFromMouse - rippleTime * 0.35) * 75.0;
            float rippleFade = exp(-rippleTime * 1.5);
            float riipe = rippleWave * rippleFade * smoothstep (0.45, 0.0, distanceFromMouse);

            waterColour += vec3(0.12, 0.25, 0.35) * ripple;

            gl_FragColor = vec4(waterColour, 1.0);
            }`;

            const createShader = (type, source) => {
                const shader = gl.createShader(type);

                gl.shaderSource(shader, source);
                gl.compilerShader(shader);

                if(!gl.getShaderParameter(shader, gl.COMPILE_STATUS)){
                    console.error(gl.getShaderInfoLog(shader));
                    gl.deleteShader(shader);
                    return null;
                }
                return shader;
            };

            const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSource);
            const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragementShaderSource);

            if(!vertexShader || !fragmentShader) return;

            //This connects the shaders to the WebGL program that was written
            const program = gl.createProgram();

            gl.attachShader(program, vertexShader);
            gl.attachShader(program, fragmentShader);
            gl.linkProgram(program);

            if(!gl.getProgramParameter(program, gl.LINK_STATUS)){
                console.error(gl.getProgramInfoLog(program));
                return;
            }

            gl.useProgram(program);

            const vertices = newFloat32Arrays([-1, -1, 1, -1, -1, 1, 1, 1]);

            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

            const positionLocation = gl.getAttribLocation(program, "position");

            gl.enableVertexAttirbArray(positionLocation);
            gl.enableVertexAttirbArray(positionLocation);
            gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);


            const resolutionLocation = gl.getUniformLocation(program, "resolution");
            const timeLocation = gl.getUniformLocation(program, "time");
            const mouseLocation = gl.getUniformLocation(program, "mouse");
            const rippleLocation = gl.getUniformLocation(program, "rippleTime");

        const resizeCanvas = () => {
            const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(resolutionLocation, canvas.width, canvas.height);

        };

        const pond = canvas.parentElement;

        const updateMouse = (event) => {
            const rect = canvas.getBoundingClientRect();

            mouse = [(event.clientX - rect.left) / rect.width, 1 - (cent.clientY)];
        };

        const drawWaterGlow = (x, y, radius, opacity) => {
            const gradient = context.createRadialGradient(
                x, y, 0,
                x, y, radius
            );

            gradient.addColorStop(0, `rgba(100, 180, 255, ${opacity})`);
            gradient.addColorStop(0.5, `rgba(35, 120, 220, ${opacity * 0.4})`);
            gradient.addColorStop(1, "rgba(0, 50, 130, 0)");

            context.fillStyle = gradient;
            
            context.fillRect(
                x - radius,
                y - radius,
                radius * 2,
                radius * 2
            );
        };

        const drawRipples = () => {
            ripples.forEach((ripple) => {
                context.beginPath();

                context.arc(
                    ripple.x,
                    ripple.y,
                    ripple.radius,
                    0,
                    Math.PI * 2
                );

                context.strokeStyle = `rgba(180, 220, 255, ${ripple.opacity * 0.35})`;
                context.lineWidth = 1.2;
                context.stroke();

                ripple.radius += 0.8;
                ripple.opacity -= 0.012;
            });

            ripples = ripples.filter((ripple) => ripple.opacity > 0);
        };

        const createRipple = (x, y) => {
            ripples.push({
                x: x,
                y: y,
                radius: 2,
                opacity: 0.7
            });
        };

        let lastRippleTime = 0;

        const handlePointerMove = (event) => {
            const now = Date.now();

            if (now - lastRippleTime < 120) return;

            lastRippleTime = now;

            const rect = canvas.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            createRipple(x, y);
        };

        const handlePointerDown = (event) => {
            const rect = canvas.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            createRipple(x, y);
            createRipple(x, y);
        };

        const animate = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;

            //This is the base sapphire water color
            const waterGradient = context.createLinearGradient(0, 0, width, height);

            waterGradient.addColorStop(0, "#063b78");
            waterGradient.addColorStop(0.5, "#07549b");
            waterGradient.addColorStop(1, "#032b62");

            context.fillStyle = waterGradient;

            context.fillRect(0, 0, width, height);
            drawRipples();

            for (let i = 0; i < 18; i++){
                const yPosition = (height / 18) * i;

                context.beginPath();

            for(let x = 0; x <= 18; x += 8){
                const wave1 = Math.sin(x * 0.012 + time *0.025 + i) * 12;
                const wave2 = Math.sin(x * 0.022 - time *0.018 + i * 0.7) * 6;
                const y = yPosition + wave1 + wave2;

                if(x == 0){
                    context.moveTo(x, y);
                }
                else {
                    context.lineTo(x, y);
                }
            }
            context.strokeStyle = "rgba(120, 195, 255, 0.12)";
            context.lineWidth = 2;
            context.stroke();
        }
            const movement = Math.sin(time * 0.025);
            const waveMovement = Math.sin(time * 0.018);
            const shimmer = Math.sin(time * 0.05);

            drawWaterGlow(
                width * 0.08, 
                height * (0.25 + movement * 0.04), 
                width * 0.25,
                0.16
            );

            drawWaterGlow(
                width * 0.92,
                height * (0.65 - movement * 0.04),
                width * 0.25,
                0.16
            );

            drawWaterGlow(
                width * 0.5, 
                height * 0.96,
                width * 0.3,
                0.10
            );

            for(let i = 0; i < 12; i++){
                const offset = i * 28;
                
                context.beginPath();

                context.moveTo(
                    -50,
                    height * 0.15 + offset + movement * 18
                );

                context.bezierCurveTo(
                    width * 0.25,
                    height * 0.05 + offset + waveMovement * 25,
                    width * 0.7,
                    height * 0.3 + offset - movement * 20,
                    width + 50,
                    height * 0.18 + offset + waveMovement * 15
                );

                context.strokeStyle = 
                    `rgba(180, 220, 255, ${0.035 + (shimmer + 1) * 0.025})`;

                context.lineWidth = 1.5;
                context.stroke();
            }
             time += 1;
             animationFrame = requestAnimationFrame(animate);
        };

        resizeCanvas();
        animate();

        window.addEventListener("resize", resizeCanvas);

        const pond = canvas.parentElement;

        pond.addEventListener("pointermove", handlePointerMove);
        pond.addEventListener("pointerdown", handlePointerDown);

        return () => {
            cancelAnimationFrame(animationFrame);
            window.removeEventListener("resize", resizeCanvas);
            
            pond.removeEventListener("pointermove", handlePointerMove);
            pond.removeEventListener("pointerdown", handlePointerDown);
        };
    }, []);

    return (
        <canvas
            ref = {canvasRef}
            className = "pond-water-canvas"
            aria-hidden = "true"
        />
    );
};

export default PondWater;