=== PSYCHIC SAYS PLATFORM ===
Complete Deployment Guide for Non-Technical Users

1. DEPLOY TO RENDER (EASIEST):
   a. Go to render.com and sign up
   b. Click "New +" and choose "Static Site"
   c. Connect your GitHub/GitLab or drag-drop the zip file
   d. Name it "psychic-says"
   e. Click "Create Static Site"
   f. Done! Your site will be live at https://psychic-says.onrender.com

2. CONNECT SUPABASE (FOR DATABASE):
   a. Go to supabase.com and sign up
   b. Create new project named "psychic-says"
   c. Copy your Project URL and anon key from Settings > API
   d. In script.js, replace:
      const SUPABASE_URL = "your-project-url"
      const SUPABASE_KEY = "your-anon-key"

3. CREATE TABLES IN SUPABASE:
   Run this SQL in Supabase SQL Editor:

   CREATE TABLE users (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     username TEXT UNIQUE,
     pin TEXT,
     email TEXT,
     created_at TIMESTAMP DEFAULT NOW()
   );

   CREATE TABLE sessions (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     user_id UUID REFERENCES users(id),
     psychic_id TEXT,
     status TEXT,
     one_time_link TEXT,
     duration INTEGER,
     started_at TIMESTAMP,
     ended_at TIMESTAMP
   );

   CREATE TABLE messages (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     session_id UUID REFERENCES sessions(id),
     sender TEXT,
     message TEXT,
     timestamp TIMESTAMP DEFAULT NOW()
   );

4. HARD-CODED PSYCHIC LOGIN:
   Username: |lklldskfkmk
   Password: 52874953*1
   (This is in psychic-login.html)

5. EMAIL NOTIFICATIONS:
   For email alerts, sign up at:
   - EmailJS.com (free tier available)
   Or use Supabase Edge Functions for emails

6. LIVE CHAT FEATURES:
   The platform includes:
   - Real-time messaging
   - Session timer
   - User/Psychic dashboards
   - Support system

7. TROUBLESHOOTING:
   If something doesn't work:
   - Check browser console (F12 > Console)
   - Ensure Supabase tables are created
   - Verify API keys are correct
   - Contact: managementpsychicsays@gmail.com

8. CUSTOMIZATION:
   Edit style.css to change colors
   Edit script.js to modify functionality
   Edit HTML files to update text

=== SUCCESS! YOUR SITE IS NOW LIVE ===
