# 🔧 Login & Registration Fix Guide

## ✅ Issues Fixed

### **1. Register Page Colors** ✅ FIXED
- ❌ **Before**: Light theme (green/blue background, white card)
- ✅ **After**: Dark theme matching login page
- ✅ New features added:
  - Dark background with animated orbs
  - Consistent with login page design
  - Phone number field (optional)
  - Password strength indicator
  - Show/hide password toggle
  - **Real API integration** (registers in database!)

### **2. Login API Connection** ✅ TESTED
- ✅ Backend API is working correctly
- ✅ Returns JWT tokens successfully
- ✅ Test confirmed: User can login

---

## 🧪 How to Test Login (Step-by-Step)

### **Option 1: Quick Test with Demo Credentials**

1. **Open**: http://localhost:3000
2. **Click**: "Get Started" button
3. **Click**: On the "User" demo credential box (it auto-fills)
4. **Click**: "Sign In" button
5. **Wait**: 1-2 seconds
6. **Success**: Should redirect to dashboard

### **Option 2: Manual Login**

1. **Open**: http://localhost:3000/login
2. **Enter Email**: `user1@example.com`
3. **Enter Password**: `password123`
4. **Click**: "Sign In"
5. **Watch**: Loading animation
6. **Success**: Redirects to dashboard

---

## 🐛 Troubleshooting Login Issues

### **If Login Button Does Nothing:**

**Possible Causes:**
1. JavaScript console error
2. Network/CORS issue
3. Backend not responding

**Solution:**
1. **Open Browser DevTools** (F12)
2. **Go to Console tab**
3. **Try logging in**
4. **Look for errors** (red text)
5. **Share the error message**

### **If You See "Login failed" Error:**

**Check These:**

1. **Are you using correct credentials?**
   ```
   Email: user1@example.com
   Password: password123
   ```

2. **Is backend running?**
   ```powershell
   docker ps
   # Should show ecocycle-backend with status "Up"
   ```

3. **Can backend be accessed?**
   ```powershell
   curl http://localhost:8000/health
   # Should return: {"status":"healthy"}
   ```

### **If Login Takes Too Long:**

**This might be a network issue:**

1. **Check browser Network tab** (F12 → Network)
2. **Try to login**
3. **Look for**: `/api/auth/login` request
4. **Check status**: Should be 200 OK

### **Common Issues & Fixes:**

#### **Issue 1: CORS Error**
```
Error: CORS policy blocked...
```
**Fix:**
```powershell
# Restart backend
docker-compose restart backend
```

#### **Issue 2: Network Error**
```
Error: Failed to fetch
```
**Fix:**
- Check if all containers are running:
```powershell
docker-compose ps
# All should show "Up"
```

#### **Issue 3: Invalid Credentials**
```
Error: Incorrect email or password
```
**Fix:**
- Use exact credentials:
  - Email: `user1@example.com`
  - Password: `password123`
- Or register a new account!

---

## 🆕 Testing New Registration

### **Register a New User:**

1. **Go to**: http://localhost:3000/register
2. **Fill in**:
   - Full Name: Your Name
   - Email: yourname@example.com
   - Phone: +91 98765 43210 (optional)
   - Role: User
   - Password: password123
   - Confirm Password: password123
3. **Click**: "Create Account"
4. **Success**: Auto-logs in and redirects to dashboard!

### **What Happens:**
1. Frontend sends registration data to backend
2. Backend creates user in database
3. Backend generates JWT token
4. Frontend auto-logs you in
5. Redirects to your new dashboard!

---

## 🔍 Detailed Debugging Steps

### **Step 1: Check All Services**

```powershell
docker-compose ps
```

**Expected Output:**
```
ecocycle-backend    Up
ecocycle-frontend   Up
ecocycle-postgres   Up (healthy)
ecocycle-redis      Up (healthy)
```

### **Step 2: Test Backend API Directly**

```powershell
# Test health
Invoke-WebRequest http://localhost:8000/health

# Test login
$body = @{username='user1@example.com';password='password123'}
Invoke-WebRequest -Uri http://localhost:8000/api/auth/login -Method POST -Body $body -ContentType 'application/x-www-form-urlencoded'
```

**Expected**: Should return JSON with `access_token`

### **Step 3: Check Frontend Logs**

```powershell
docker logs ecocycle-frontend --tail 50
```

**Look for**: Compilation errors or warnings

### **Step 4: Check Backend Logs**

```powershell
docker logs ecocycle-backend --tail 50
```

**Look for**: Error messages when you try to login

### **Step 5: Check Browser Console**

1. **Open**: http://localhost:3000/login
2. **Press**: F12 (DevTools)
3. **Go to**: Console tab
4. **Try**: Login
5. **Look for**: Red error messages

---

## 🔄 Complete Reset (If Nothing Works)

If you're still having issues, try a complete reset:

```powershell
# Stop everything
docker-compose down

# Clear browser cache
# In browser: Ctrl+Shift+Delete → Clear browsing data

# Start fresh
docker-compose up -d

# Wait 15 seconds
Start-Sleep -Seconds 15

# Test
curl http://localhost:8000/health
curl http://localhost:3000
```

---

## 📝 Quick Reference

### **Test Accounts:**
```
👤 User:
   Email: user1@example.com
   Password: password123
   Points: 1,245

♻️ Recycler:
   Email: recycler1@example.com
   Password: password123

👨‍💼 Admin:
   Email: admin@ecocycle.com
   Password: admin123
```

### **Important URLs:**
```
Frontend:        http://localhost:3000
Backend API:     http://localhost:8000
API Docs:        http://localhost:8000/docs
Login Page:      http://localhost:3000/login
Register Page:   http://localhost:3000/register
Dashboard:       http://localhost:3000/dashboard
```

---

## 🎯 What Should Happen (Normal Flow)

### **Successful Login:**
```
1. Enter credentials
   ↓
2. Click "Sign In"
   ↓
3. Button shows loading spinner
   ↓
4. Frontend calls: POST /api/auth/login
   ↓
5. Backend validates credentials
   ↓
6. Backend returns JWT token
   ↓
7. Frontend stores token in localStorage
   ↓
8. Page redirects to /dashboard
   ↓
9. Dashboard fetches user data
   ↓
10. Dashboard displays real data
```

### **Successful Registration:**
```
1. Fill registration form
   ↓
2. Click "Create Account"
   ↓
3. Frontend calls: POST /api/auth/register
   ↓
4. Backend creates user in database
   ↓
5. Frontend calls: POST /api/auth/login
   ↓
6. Backend returns JWT token
   ↓
7. Frontend stores token
   ↓
8. Redirects to dashboard
```

---

## 🆘 Still Having Issues?

### **Collect This Information:**

1. **Browser Console Error** (F12 → Console → Screenshot)
2. **Network Request** (F12 → Network → Click on login request → Screenshot)
3. **Backend Logs**:
   ```powershell
   docker logs ecocycle-backend --tail 50 > backend_logs.txt
   ```
4. **Frontend Logs**:
   ```powershell
   docker logs ecocycle-frontend --tail 50 > frontend_logs.txt
   ```

### **Common Solutions:**

**90% of login issues are fixed by:**

1. ✅ Using correct credentials exactly as shown
2. ✅ Clearing browser cache (Ctrl+Shift+Delete)
3. ✅ Restarting containers:
   ```powershell
   docker-compose restart backend frontend
   ```
4. ✅ Checking all services are "Up":
   ```powershell
   docker-compose ps
   ```

---

## ✅ Verification Checklist

After fixes, verify these work:

- [ ] Can open login page without errors
- [ ] Can see demo credentials box
- [ ] Can click on demo credential (auto-fills form)
- [ ] Sign in button responds to click
- [ ] Loading spinner appears
- [ ] Redirects to dashboard (within 2-3 seconds)
- [ ] Dashboard shows real data (1,245 points)
- [ ] Can open reward modal
- [ ] Can logout and return to home

- [ ] Register page has dark theme (not white/green)
- [ ] Can fill registration form
- [ ] Create account button works
- [ ] New user can login after registration

---

## 🎉 Success Indicators

**You know it's working when:**
✅ Login takes 1-2 seconds
✅ Dashboard shows: "Welcome back, Arjun 👋"
✅ Points show: 1,245
✅ CO₂ saved shows: 42 kg
✅ Browser console has no errors
✅ Register page matches login page design

---

**Try it now: http://localhost:3000/login** 🚀

