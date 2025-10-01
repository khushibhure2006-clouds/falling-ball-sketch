let y = 0;

function setup() {
  createCanvas(400, 400);
  
  background ('rgb(146,33,33)'); 
  
}

function draw() 
{
  background('rgb(160,15,15)'); // Refresh the red background each frame
   if (y <= height / 2)
  strokeWeight (20)
  if (y <= height / 2)
  stroke ('rgb(6,6,153)');
  point(200,y);
  
y += 2// Move the dot downward

  // Stop when it reaches the center
  if (y >= height / 2)
    {
    strokeWeight (50)
      stroke ('green');
  }
}