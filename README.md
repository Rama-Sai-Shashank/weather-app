Weather App 🌦️
A sleek, modern, and dynamic weather application built with plain HTML, Tailwind CSS, and JavaScript. This app fetches real-time data from the OpenWeatherMap API to display current conditions, hourly and 5-day forecasts with a dynamic, weather-responsive background.

Features ✨
Real-Time Weather Data: Get up-to-the-minute weather information for any city in the world.

Geolocation: Instantly check the weather for your current location with one click.

Dynamic Backgrounds: The UI background gradient changes based on the current weather conditions (e.g., Clear, Clouds, Rain, Snow, Night).

Hourly & 5-Day Forecasts: Scroll through a 24-hour hourly forecast and a 5-day forecast to plan your week.

Detailed Information: Displays essential details like "Feels Like" temperature, humidity, wind speed, pressure, sunrise, and sunset times.

Live Local Time: Shows the current time for the searched city, updating every second.

Unit Toggle: Easily switch between Metric (°C, m/s) and Imperial (°F, mph) units.

Fully Responsive: A clean and modern design that looks great on both desktop and mobile devices.

App Preview
(It is highly recommended to add a screenshot of your finished application here. You can name it preview.png and place it in your project folder.)

Tech Stack
Frontend: HTML, Tailwind CSS (via CDN), JavaScript (Vanilla)

API: OpenWeatherMap API

Deployment: Vercel

Getting Started
Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

Prerequisites
You will need a free API key from OpenWeatherMap to fetch weather data.

Go to OpenWeatherMap and create a free account.

Navigate to the "API keys" tab on your account page.

Copy your default API key.

Note: It can take anywhere from a few minutes to a couple of hours for a new API key to become active.

Installation & Cloning
This project does not require any local installation of packages (npm install).

Clone the repository

Bash
git clone https://github.com/your-username/weather-app.git
Navigate into the project directory

Bash
cd weather-app
Open in browser Simply open the index.html file directly in your web browser to run the application locally. Note: It will not fetch weather data locally because the API key is missing. To see it work, you must deploy it.

Deployment 🚀
This project is configured for easy and secure deployment on Vercel.

Push to GitHub: Push the project code to your own GitHub repository.

Import to Vercel:

Go to your Vercel dashboard and click "Add New... -> Project".

Import the GitHub repository you just created.

Configure Project Settings: During the import process, Vercel will ask for project settings. You must configure two things:

A. Environment Variables:

Go to the "Environment Variables" section.

Create a new variable with the following details:

Name: PUBLIC_WEATHER_API_KEY

Value: Paste your OpenWeatherMap API key here.

B. Build & Development Settings:

Expand the "Build & Development Settings" section.

Set the Build Command to: npm run build

Set the Output Directory to: . (a single dot).

Deploy: Click the "Deploy" button. Vercel will automatically run the build script, inject your secret API key, and deploy your site to a live URL. Any future git push to the main branch will automatically trigger a new deployment.
