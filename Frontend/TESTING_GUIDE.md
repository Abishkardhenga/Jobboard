# Job Board Testing Guide

## Test Environment
- **Dev Server**: http://localhost:5174/
- **API Base**: `http://localhost:3000` (or configured in `.env`)

## Test Credentials
```
Email: user1@example.com
Password: password123
```

## Test Scenarios

### 1. Authentication Flow
**Goal**: Verify login redirects users to correct dashboard based on role

**Steps**:
1. Navigate to http://localhost:5174/login
2. Enter `user1@example.com` and `password123`
3. Click "Sign In"
4. **Expected**: 
   - Token stored in cookies
   - User data stored in localStorage
   - Redirected to role-based dashboard:
     - `freelancer` → `/freelancer/dashboard`
     - `client` → `/client/browse-services`
     - `jobseeker` → `/jobseeker/dashboard`
     - `jobprovider` → `/jobprovider/dashboard`

**Verification**:
- Check browser cookies: should have `access_token`
- Check localStorage: should have `user` object
- Navbar should show user profile dropdown

---

### 2. Profile Navigation
**Goal**: Verify user profile dropdown navigation

**Steps**:
1. After login, click user profile in navbar (top-right)
2. Hover over profile dropdown
3. **Expected**: Should see options:
   - Dashboard
   - Profile
   - Logout

**Verification**:
- Profile dropdown opens on click
- All menu items are clickable
- Dashboard link redirects to correct role dashboard

---

### 3. Job Creation (PostJobPage)
**Goal**: Verify job posting form with API integration

**Steps**:
1. Login as `jobprovider` role
2. Navigate to `/jobprovider/post-job`
3. Fill form:
   - Title: "React Developer Needed"
   - Company: "Tech Corp"
   - Location: "San Francisco, CA"
   - Job Type: "Full-time"
   - Experience Level: "Mid-level"
   - Salary: 120000
   - Description: "We need an experienced React developer..."
   - Requirements: "React, Node.js, PostgreSQL"
   - Benefits: "Health insurance, Remote work"
4. Click "Publish Job"
5. **Expected**: 
   - Form validates before submission
   - Success toast appears: "Job posted successfully"
   - Redirect to `/jobprovider/dashboard`
   - New job visible in dashboard

**Error Cases**:
- Leave required fields empty → show validation error
- Enter invalid salary → show error message

---

### 4. Service Creation (PostServicePage)
**Goal**: Verify service posting form with API integration

**Steps**:
1. Login as `freelancer` role
2. Navigate to `/freelancer/post-service`
3. Fill form:
   - Title: "Full Stack Development"
   - Category: "Web Development"
   - Description: "I provide professional full stack development services with 5+ years experience in React, Node.js, and PostgreSQL..."
   - Price: 50
   - Delivery Time: 7
   - Tags: "react, nodejs, web development"
4. Click "Publish Service"
5. **Expected**:
   - Form validates (description must be 30+ chars)
   - Success toast: "Service created successfully"
   - Redirect to `/freelancer/dashboard`
   - New service visible in dashboard

**Error Cases**:
- Description < 30 chars → validation error
- Empty category → validation error
- Tags parsed correctly from comma-separated input

---

### 5. Service Browsing (Client)
**Goal**: Verify clients can browse and filter services

**Steps**:
1. Login as `client` role
2. Should be redirected to `/client/browse-services`
3. **Expected**: 
   - List of available services displayed
   - Each service shows: title, price, delivery time, seller info
   - Can see "Order Now" button

**Verification**:
- Services load from API
- Pricing and delivery time display correctly
- Seller information shown (name, profile type)

---

### 6. Job Browsing (Job Seeker)
**Goal**: Verify job seekers can browse and apply for jobs

**Steps**:
1. Login as `jobseeker` role
2. Navigate to `/jobseeker/browse-jobs`
3. **Expected**:
   - List of available jobs displayed
   - Can filter by search, job type, experience level
   - Each job shows company, location, salary, requirements

**Verification**:
- Jobs load from API
- Filters work correctly
- Application data calculated in dashboard

---

### 7. Dashboard Data (Freelancer)
**Goal**: Verify freelancer dashboard shows real API data

**Expected Data**:
- **Total Earnings**: Sum of completed order amounts
- **Active Orders**: Count of non-completed orders
- **Total Services**: Count of freelancer's services
- **My Services List**: Paginated list with price and delivery time
- **Active Orders List**: Status, client info, amount

**Verification**:
- All stats calculate correctly
- Data refreshes when navigating back
- Pagination works for service/order lists

---

### 8. Dashboard Data (Client)
**Goal**: Verify client dashboard shows real API data

**Expected Data**:
- **Total Spent**: Sum of all order amounts
- **Active Orders**: Count of pending/in-progress orders
- **Unique Freelancers**: Count of unique sellers
- **Services Used**: List of services with seller info

---

### 9. Dashboard Data (Job Provider)
**Goal**: Verify job provider dashboard shows real API data

**Expected Data**:
- **Active Jobs**: Count of open jobs
- **Total Jobs**: Total jobs posted
- **Total Applications**: Sum of applications received
- **My Jobs List**: Jobs with application count

---

### 10. Logout Flow
**Goal**: Verify logout clears authentication

**Steps**:
1. Click user profile dropdown
2. Click "Logout"
3. **Expected**:
   - Cookies cleared (access_token removed)
   - localStorage cleared (user removed)
   - Redirect to `/login`
   - Cannot access protected pages (redirects to login)

---

### 11. Early Redirect (Already Logged In)
**Goal**: Verify logged-in users can't access login page

**Steps**:
1. Login successfully
2. Try to navigate to `/login`
3. **Expected**: Immediately redirect to dashboard (not login page)

---

### 12. Error Boundary
**Goal**: Verify app doesn't crash on errors

**Steps**:
1. Cause an error (e.g., open browser dev tools, trigger error)
2. **Expected**: Error Boundary catches it
   - Shows error message
   - "Go Home" button to navigate to home
   - "Try Again" button to retry

---

### 13. Toast Notifications
**Goal**: Verify toast notifications appear for success/error

**Expected Toasts**:
- Success: Green background, appears for 3 seconds
- Error: Red background, appears for 4 seconds
- Position: Top-right corner
- Multiple toasts stack vertically

---

## Command Reference

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Test with real backend
# 1. Set API_BASE_URL in .env.local
# 2. Ensure backend is running on :3000
# 3. Start dev server
```

## Known Test Users

Try different roles with variations:
- `user2@example.com` → different role
- `user3@example.com` → another role

## Debugging Tips

**Check Network Requests**:
1. Open DevTools (F12)
2. Go to Network tab
3. Filter by XHR
4. Check request/response bodies

**Check Console Errors**:
- Open DevTools Console
- Look for red errors
- Check error boundaries catching issues

**Verify Auth State**:
1. DevTools → Application → Cookies
2. Look for `access_token` (should be JWT)
3. DevTools → Application → Local Storage
4. Look for `user` (should be JSON object)

**Check Toast Messages**:
- In Network tab under XHR
- Look for API responses
- Match responses to toast notifications

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Token not provided" error | Login again, check cookies |
| Form won't submit | Check validation errors in form |
| Services show as undefined | Check API response structure |
| Dashboard stats wrong | Verify API data calculations |
| Redirect not working | Check browser cookies/localStorage |
| Error Boundary showing | Check browser console for stack trace |

---

## Success Criteria

✅ All authentication flows work correctly
✅ Role-based redirects function properly
✅ Forms validate and submit to API
✅ Real data displays on dashboards
✅ Toast notifications appear for all operations
✅ Error boundary catches crashes gracefully
✅ Token refresh handles 401 responses
✅ Logout clears all auth state
✅ No console errors during normal usage
