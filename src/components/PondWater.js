import React, { useEffect, useRef } from "react";
import "./PondWater.css";

const PondWater = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");

        let animationFrame;
        let time = 0;

        let ripples = [];

        const resizeCanvas = () => {
            const width = canvas.clientWidth;
            const height = canvas.clientHeight;
            
            const pixelRatio = window.devicePixelRatio || 1;

            canvas.width = width * pixelRatio;
            canvas.height = height * pixelRatio;

            context.setTransform (
                pixelRatio, 0, 0, pixelRatio, 0, 0
            );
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

            context.clearRect(0, 0, width, height);
            drawRipples();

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