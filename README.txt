README.txt

Project: Playwright Automation Suite for User Management

Description:
This test suite automates key user management workflows using Playwright with JavaScript.
It includes login validation, user creation, update, search, and deletion functionalities.

Directory Structure:
- /Classes/LoginPage.js       → Handles login page interactions
- /Classes/NewUser.js         → Automates new user creation
- /Classes/SearchUser.js      → Automates user search functionality
- /Classes/DeleteUser.js      → Automates user deletion
- /Classes/UpdateUser.js      → Automates user update functionality
- /tests/userTests.js         → Contains all test cases

Prerequisites:
- Node.js installed
- Playwright installed (`npm install @playwright/test`)
- GitHub repo initialized (optional)
- Test environment with valid credentials

Test Scenarios:

1. HomePageLogin
   - Logs in using Admin credentials
   - Verifies page title after login

2. CreateNewUser
   - Logs in as Admin
   - Creates a new user with username 'OrangeTest'
   - Waits 5 seconds for UI stabilization

3. UpdateUser
   - Logs in as Admin
   - Updates 'OrangeTest' to 'JohnTest' with new credentials
   - Logs the initial username before update

4. SearchUser
   - Logs in as Admin
   - Searches for user 'maria' in the system

5. DeleteUser
   - Logs in as Admin
   - Deletes user 'OrangeTest' from the system

Execution:
Run tests using Playwright Test Runner:
  npx playwright test

Optional:
To run a specific test:
  npx playwright test userTests.js -g "CreateNewUser"

Notes:
- All tests use hard waits (`waitForTimeout`) for simplicity. Consider replacing with smart waits for production.
- Ensure the application under test is running and accessible before executing tests.
- Credentials and test data should be managed securely in real-world scenarios.

Author: Pavan