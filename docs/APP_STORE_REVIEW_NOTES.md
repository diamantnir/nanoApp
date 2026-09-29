# App Store Review Notes (paste into App Review Information — max 4000 chars)

```
1. SCREEN RECORDING
A screen recording on a physical iPhone (latest iOS) is attached. It shows app launch, Live Theft Map, location permission, Travel Mode, alerts, and typical user flow.

2. TESTED DEVICES
• iPhone (device used in recording), iOS 18+ (latest at time of testing)
• Single device only

3. APP FUNCTION AND TARGET AUDIENCE
Nano Clear Watch Care is a personal safety app for luxury watch owners and users seeking watch-theft risk awareness. It provides: Live Theft Map of reported theft activity; nearby high-theft area awareness; Travel Mode alerts on entering higher-risk areas; safety tips for securing or avoiding wearing a valuable watch. Information is for awareness and personal safety only.

4. ACCESSING THE MAIN FEATURES
No account or sign-in is required for core features.
1. Launch the app.
2. Allow location access when prompted.
3. Open Live Theft Map (center bottom tab).
4. Enable Travel Mode in the bottom sheet.
5. Test alert without travelling: With Travel Mode On, tap "Simulate zone entry" (above the toggle). The app moves your position to the first risk pin and triggers the same logic as real GPS—on-screen banner and local notification (if notifications allowed). Tap "Exit simulated zone" to test exit alert.
No sample files required.

5. EXTERNAL SERVICES
• Apple Location Services — user location
• Mapbox — theft map display
• Nano Clear API (https://api.nanoclear.com) — theft-area data; Mapbox geocoding proxy
• Expo Notifications (local on-device) — Travel Mode zone entry/exit alerts
• No third-party analytics in this build
No in-app payments, subscriptions, or Apple IAP. Signup purchase question is informational only.

6. REGIONAL DIFFERENCES
App works consistently across regions. Theft report availability varies by geographic area.

7. REGULATED SERVICES AND THIRD-PARTY MATERIAL
Not medical, financial, legal, emergency, or law-enforcement services. Theft-area info is general informational content only.
• Mapbox — map tiles and geocoding (Nano Clear Mapbox account)
• Nano Clear — risk data at api.nanoclear.com/api/risk-locations
• Nano Clear owns logos/product imagery; watch brands in collections are descriptive only
Nano Clear is authorized to use Mapbox and publish risk content via its API.
```
