# 🗺️ Google Maps Setup Guide for Diva Global School

This guide will help you set up Google Maps integration to display your school's location on the website.

## 📋 Prerequisites

- Google Account
- Credit card for Google Cloud Platform (required for verification, but free tier available)
- 10-15 minutes setup time

## 🚀 Step-by-Step Setup

### Step 1: Create Google Cloud Project

1. **Go to [Google Cloud Console](https://console.cloud.google.com/)**
2. **Create a new project:**
   - Click "Select a project" → "New Project"
   - Name: "Diva Global School Website"
   - Click "Create"

### Step 2: Enable Maps JavaScript API

1. **In Google Cloud Console, go to "APIs & Services" → "Library"**
2. **Search for "Maps JavaScript API"**
3. **Click on it and press "Enable"**
4. **Also enable these APIs for full functionality:**
   - Places API (for location search)
   - Geocoding API (for address conversion)
   - Directions API (for route planning)

### Step 3: Create API Key

1. **Go to "APIs & Services" → "Credentials"**
2. **Click "Create Credentials" → "API Key"**
3. **Copy the generated API key** (looks like: `AIzaSyB...`)
4. **Click "Restrict Key" (Important for security)**

### Step 4: Configure API Key Restrictions

#### **Application Restrictions:**
- Select "HTTP referrers (web sites)"
- Add these referrers:
  ```
  http://localhost:8000/*
  https://yourdomain.com/*
  https://www.yourdomain.com/*
  ```

#### **API Restrictions:**
- Select "Restrict key"
- Choose these APIs:
  - Maps JavaScript API
  - Places API
  - Geocoding API
  - Directions API

### Step 5: Configure Your Website

1. **Open `index.html`** in your website files
2. **Find this line** (around line 13):
   ```html
   <script async defer src="https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&callback=initMap&libraries=places"></script>
   ```
3. **Replace `YOUR_GOOGLE_MAPS_API_KEY`** with your actual API key:
   ```html
   <script async defer src="https://maps.googleapis.com/maps/api/js?key=AIzaSyB...&callback=initMap&libraries=places"></script>
   ```

### Step 6: Update School Coordinates (Optional)

1. **Open `script.js`** in your website files
2. **Find the `SCHOOL_LOCATION` object** (around line 709)
3. **Update coordinates if needed:**

```javascript
const SCHOOL_LOCATION = {
    lat: 26.8467,  // Your school's latitude
    lng: 75.7794,  // Your school's longitude
    address: "Niwaru Link Road, Balaji Vihar 37, Govindpura, Jaipur, Rajasthan 302044",
    name: "Diva Global School"
};
```

#### **To Get Exact Coordinates:**
1. Go to [Google Maps](https://maps.google.com)
2. Search for your school address
3. Right-click on the exact location
4. Select "What's here?"
5. Copy the coordinates (format: lat, lng)

### Step 7: Test the Map

1. **Open your website** in a browser
2. **Navigate to the Contact section**
3. **Verify the map loads** with your school's location
4. **Test the control buttons:**
   - "Open in Google Maps"
   - "Get Directions"

## 🎯 Features Included

### **Interactive Map:**
- 📍 Custom school marker with star icon
- 🏫 School information popup
- 🗺️ Street view and satellite options
- 🔍 Zoom and pan controls

### **Map Controls:**
- **"Open in Google Maps"** - Opens location in Google Maps app/website
- **"Get Directions"** - Provides turn-by-turn directions from user's location

### **Information Popup:**
- School name and address
- Phone number
- Operating hours
- Direct link to Google Maps

## 💰 Pricing Information

### **Free Tier (Google Maps Platform):**
- **$200 free credit** per month
- **28,000+ map loads** per month for free
- Perfect for school websites

### **What counts as usage:**
- Each map load = 1 request
- Each directions request = 1 request
- Typical school website: 100-1000 requests/month

## 🔧 Troubleshooting

### Map Not Loading

1. **Check API key** in browser console (F12)
2. **Verify API key restrictions** match your domain
3. **Ensure APIs are enabled** in Google Cloud Console
4. **Check billing account** is set up (required even for free tier)

### "For development purposes only" Watermark

- This appears when API key restrictions are not properly configured
- Add your domain to the HTTP referrers list
- Remove any unnecessary restrictions

### Quota Exceeded Error

- You've exceeded the free tier limits
- Enable billing to continue (charges apply beyond free tier)
- Monitor usage in Google Cloud Console

## 🔐 Security Best Practices

1. **Always restrict your API key:**
   - Use HTTP referrers for web applications
   - Limit to specific APIs
   - Never share your API key publicly

2. **Monitor usage:**
   - Set up billing alerts
   - Review API usage regularly
   - Remove unused restrictions

3. **Use environment variables** for production:
   - Don't commit API keys to version control
   - Use build-time environment variables

## 📱 Mobile Features

- **Responsive design** - Map adapts to mobile screens
- **Touch controls** - Pinch to zoom, drag to pan
- **Native integration** - "Get Directions" opens device's map app

## 🎨 Customization Options

### **Map Styling:**
You can customize the map appearance by modifying the `styles` array in `script.js`:

```javascript
styles: [
    {
        featureType: 'poi',
        elementType: 'labels',
        stylers: [{ visibility: 'on' }]
    }
    // Add more styling rules
]
```

### **Marker Icon:**
The custom marker uses SVG. You can modify the icon in the `markerIcon` object:

```javascript
const markerIcon = {
    url: 'data:image/svg+xml;base64=' + btoa(`
        <!-- Your custom SVG here -->
    `),
    scaledSize: new google.maps.Size(48, 48),
    anchor: new google.maps.Point(24, 48)
};
```

## 🆘 Support

If you need help:

1. **Google Maps Platform Documentation:** https://developers.google.com/maps/documentation
2. **Google Cloud Support:** https://cloud.google.com/support
3. **Stack Overflow:** Tag questions with `google-maps-api-3`

## 📊 Analytics

Consider setting up:
- **Google Analytics** to track map interactions
- **Google Cloud Monitoring** for API usage tracking
- **User feedback** on map functionality

---

**✅ Once configured, your website will display an interactive Google Map showing Diva Global School's exact location with professional styling and functionality!**

**🌟 The map includes custom markers, information popups, and direct integration with Google Maps for directions - providing visitors with the best way to find and visit your school.** 