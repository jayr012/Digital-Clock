// Function to update the clock every second
function updateClock() {
  const now = new Date();
  
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const day = daysOfWeek[now.getDay()]; // Get the day name from the Date object
  
  const hours = String(now.getHours()).padStart(2, '0');  // Ensure two digits
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  // Display the day and time in the respective elements
  document.getElementById("day-text").textContent = day;
  document.getElementById("hour-time").textContent = hours;
  document.getElementById("minute-time").textContent = minutes;
  document.getElementById("second-time").textContent = seconds;
}

// Update the clock immediately when the page loads
updateClock();

// Set an interval to update the clock every second
setInterval(updateClock, 1000);

// Function to create random weather effects (Rain, Lightning, Snow, Fog, Wind)
function createRandomEffect() {
  const effects = ['rain', 'lightning', 'snow', 'fog', 'wind'];
  const randomEffect = effects[Math.floor(Math.random() * effects.length)];
  
  if (randomEffect === 'rain') {
    startRainEffect();
  } else if (randomEffect === 'lightning') {
    startLightningEffect();
  } else if (randomEffect === 'snow') {
    startSnowEffect();
  } else if (randomEffect === 'fog') {
    startFogEffect();
  } else if (randomEffect === 'wind') {
    startWindEffect();
  }
}

// Initialize a canvas for random weather effects
const canvas = document.createElement('canvas');
document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');

// Make the canvas fill the entire screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Function to start the rain effect
function startRainEffect() {
  let drops = [];
  
  // Create raindrops with more visible properties
  for (let i = 0; i < 200; i++) { // Increased number of drops for a fuller effect
    drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      length: Math.random() * 25 + 15, // Longer raindrops
      speed: Math.random() * 5 + 2,  // Slower falling speed for visibility
      opacity: Math.random() * 0.5 + 0.5,  // More opacity for visibility
    });
  }
  
  function animateRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    ctx.fillStyle = 'rgba(255, 255, 255, 1)'; // Full white color for rain
    ctx.strokeStyle = 'rgba(255, 255, 255, 1)';
    
    drops.forEach((drop) => {
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x, drop.y + drop.length);
      ctx.lineWidth = 3; // Thicker raindrops for more visibility
      ctx.stroke();
      
      drop.y += drop.speed;
      
      // Reset the position of the raindrop if it reaches the bottom
      if (drop.y > canvas.height) {
        drop.y = -drop.length;
        drop.x = Math.random() * canvas.width;
      }
    });
    
    requestAnimationFrame(animateRain);
  }
  
  animateRain();
}

// Function to start the lightning effect
function startLightningEffect() {
  let lightningTimer = 0;

  function generateLightning() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    
    // Randomly trigger a lightning bolt
    if (Math.random() < 0.1) { // Increased the chance of lightning appearing
      drawLightning();
      
      // Flash effect
      document.body.style.backgroundColor = 'white';
      setTimeout(() => {
        document.body.style.backgroundColor = ''; // Restore original background color
      }, 300); // Longer flash duration for better effect
    }
    
    lightningTimer++;
    if (lightningTimer > 60) lightningTimer = 0;
    
    requestAnimationFrame(generateLightning);
  }
  
  generateLightning();
}

// Function to generate a lightning bolt with jagged lines
function drawLightning() {
  const startX = Math.random() * canvas.width; // Random starting X position
  const startY = 0; // Start from the top of the canvas
  const endX = Math.random() * canvas.width; // Random ending X position
  const endY = canvas.height; // End at the bottom of the canvas

  // Lightning color and properties
  ctx.strokeStyle = 'rgba(255, 255, 255, 1)';
  ctx.lineWidth = 5; // Thicker lightning for visibility

  // Draw the lightning path (jagged and branching)
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  
  // Create a jagged path for the lightning bolt
  let currentX = startX;
  let currentY = startY;

  // Add several random bends to simulate the jagged lightning strike
  for (let i = 0; i < 8; i++) { // More bends for more realistic lightning
    currentX += Math.random() * 60 - 30; // Small random horizontal shift
    currentY += Math.random() * 50 + 10; // Random vertical shift (lightning travels downward)
    ctx.lineTo(currentX, currentY);
  }

  // Final strike to the bottom of the canvas
  ctx.lineTo(endX, endY);
  
  ctx.stroke();
}

// Function to start the snow effect
function startSnowEffect() {
  let snowflakes = [];
  
  // Create snowflakes
  for (let i = 0; i < 150; i++) { // Increased number of snowflakes for a more covered effect
    snowflakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 5 + 2, // Snowflake size
      speed: Math.random() * 1 + 0.5,  // Speed of falling snowflakes
      opacity: Math.random() * 0.5 + 0.5,  // Opacity for better visibility
    });
  }
  
  function animateSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    ctx.fillStyle = 'rgba(255, 255, 255, 1)'; // Full white color for snowflakes
    
    snowflakes.forEach((snowflake) => {
      ctx.beginPath();
      ctx.arc(snowflake.x, snowflake.y, snowflake.size, 0, Math.PI * 2);
      ctx.fill();
      
      snowflake.y += snowflake.speed;
      
      // Reset the position of the snowflake if it reaches the bottom
      if (snowflake.y > canvas.height) {
        snowflake.y = -snowflake.size;
        snowflake.x = Math.random() * canvas.width;
      }
    });
    
    requestAnimationFrame(animateSnow);
  }
  
  animateSnow();
}

// Function to start the fog effect
function startFogEffect() {
  let fogs = [];
  
  // Create multiple layers of fog with varying speeds and opacities
  for (let i = 0; i < 3; i++) {
    fogs.push({
      x: 0,
      y: Math.random() * canvas.height,
      width: canvas.width,
      height: Math.random() * 50 + 60, // Fog height varies
      opacity: Math.random() * 0.2 + 0.2, // Semi-transparent fog layers
      speed: Math.random() * 0.1 + 0.05 // Slow movement for the fog
    });
  }

  function animateFog() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas

    fogs.forEach((fog) => {
      ctx.fillStyle = `rgba(255, 255, 255, ${fog.opacity})`; // Fog color with opacity
      ctx.fillRect(fog.x, fog.y, fog.width, fog.height);
      
      // Move fog across the screen
      fog.x += fog.speed;
      if (fog.x > canvas.width) {
        fog.x = -fog.width; // Reset fog to the left side
      }
    });

    requestAnimationFrame(animateFog);
  }

  animateFog();
}

// Function to start the wind effect
function startWindEffect() {
  let windSpeed = Math.random() * 2 + 1; // Wind speed between 1 and 3
  let windDirection = Math.random() > 0.5 ? 1 : -1; // Random wind direction (left or right)

  // Apply wind effect to rain or snowflakes
  function modifyWindEffect() {
    // Apply wind effect to raindrops
    if (drops) {
      drops.forEach((drop) => {
        drop.x += windSpeed * windDirection; // Move raindrops left or right
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x, drop.y + drop.length);
        ctx.lineWidth = 3;
        ctx.stroke();
      });
    }

    // Apply wind effect to snowflakes
    if (snowflakes) {
      snowflakes.forEach((snowflake) => {
        snowflake.x += windSpeed * windDirection; // Move snowflakes left or right
        ctx.beginPath();
        ctx.arc(snowflake.x, snowflake.y, snowflake.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    requestAnimationFrame(modifyWindEffect);
  }

  modifyWindEffect();
}

// Call the random effect function every 6 seconds
setInterval(createRandomEffect, 6000);

// Initial call to random effect on load
createRandomEffect();
