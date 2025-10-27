const fs = require('fs');

// Path to the HTML file
const filePath = 'index.html';

// Read the API key from Vercel's environment variables
// This MUST match the name you used in Vercel settings.
const apiKey = process.env.PUBLIC_WEATHER_API_KEY;

if (!apiKey) {
  console.error('ERROR: PUBLIC_WEATHER_API_KEY is not set in Vercel environment.');
  process.exit(1); // Exit with an error code
}

try {
  // Read the HTML file
  let htmlContent = fs.readFileSync(filePath, 'utf8');

  // Replace the placeholder
  // It looks for '%PUBLIC_WEATHER_API_KEY%'
  htmlContent = htmlContent.replace(
    /'%PUBLIC_WEATHER_API_KEY%'/g,
    `'${apiKey}'` // Note the quotes to keep it a string in JS
  );

  // Write the modified content back to the file
  fs.writeFileSync(filePath, htmlContent, 'utf8');
  
  console.log('Successfully injected API key into index.html.');

} catch (err) {
  console.error('Error during build process:', err);
  process.exit(1);
}
